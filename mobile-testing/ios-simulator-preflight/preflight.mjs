// Pure plan for an authorized, explicitly selected iOS simulator. Never executes commands.
const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
export function plan({ host, xcode, expectedXcode, inventory, udid, runtime, artifact }) {
  const errors = [];
  if (host !== 'darwin') errors.push('macOS required');
  if (!expectedXcode || xcode !== expectedXcode) errors.push('Xcode mismatch');
  if (!UUID.test(udid ?? '')) errors.push('explicit simulator UUID required');
  const devices = Object.entries(inventory?.devices ?? {}).flatMap(([r, rows]) =>
    rows.map((device) => ({ ...device, runtime: r })),
  );
  const matches = devices.filter((device) => device.udid === udid);
  const selected = matches.length === 1 ? matches[0] : undefined;
  if (!selected || selected.isAvailable !== true) errors.push('simulator unavailable or ambiguous');
  if (selected && selected.runtime !== runtime) errors.push('runtime mismatch');
  if (selected && !['Booted', 'Shutdown'].includes(selected.state))
    errors.push('unsupported simulator state');
  if (
    artifact?.target !== 'iphonesimulator' ||
    !artifact.path?.endsWith('.app') ||
    !artifact.bundleId ||
    artifact.bundleId !== artifact.expectedBundleId
  )
    errors.push('simulator artifact mismatch');
  if (errors.length) return { ready: false, errors, commands: [], cleanup: [] };
  const ownedBoot = selected.state === 'Shutdown';
  const commands = [];
  if (ownedBoot) commands.push(['xcrun', 'simctl', 'boot', udid]);
  commands.push(['xcrun', 'simctl', 'bootstatus', udid, '-b']);
  commands.push(['xcrun', 'simctl', 'install', udid, artifact.path]);
  commands.push(['xcrun', 'simctl', 'launch', udid, artifact.bundleId]);
  return {
    ready: true,
    errors: [],
    commands,
    cleanup: ownedBoot ? [['xcrun', 'simctl', 'shutdown', udid]] : [],
  };
}
