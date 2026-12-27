export function selectDevices(devices, budget) {
  if (!Number.isSafeInteger(budget) || budget < 0) throw new Error('Invalid budget');
  const seen = new Set();
  for (const d of devices) {
    if (
      !d.id ||
      seen.has(d.id) ||
      !['android', 'ios'].includes(d.platform) ||
      !Number.isFinite(d.risk) ||
      d.risk < 0
    )
      throw new Error('Invalid device');
    seen.add(d.id);
  }
  const ranked = [...devices].sort(
    (a, b) => b.risk - a.risk || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
  );
  const selected = [];
  for (const platform of ['android', 'ios']) {
    const candidate = ranked.find((d) => d.platform === platform);
    if (candidate && selected.length < budget) selected.push(candidate);
  }
  for (const d of ranked) if (selected.length < budget && !selected.includes(d)) selected.push(d);
  return {
    selected: selected.map((d) => d.id),
    uncoveredPlatforms: ['android', 'ios'].filter((p) => !selected.some((d) => d.platform === p)),
  };
}
