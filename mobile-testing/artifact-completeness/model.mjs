// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ run, device, result, artifacts }) {
  const required = result === 'fail' ? ['report', 'driver-log', 'screenshot'] : ['report'];
  return required.filter(
    (kind) =>
      !artifacts.some(
        (a) =>
          a.kind === kind &&
          a.run === run &&
          a.device === device &&
          a.redacted === true &&
          /^[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/.test(a.file),
      ),
  );
}
