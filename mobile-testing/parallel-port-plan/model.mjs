// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate(workers) {
  const devices = new Set(),
    ports = new Set(),
    errors = [];
  for (const w of workers) {
    if (!w.device || devices.has(w.device)) errors.push(w.id + ':device');
    devices.add(w.device);
    if (!['Android', 'iOS'].includes(w.platform)) {
      errors.push(w.id + ':platform');
      continue;
    }
    const fields = [
      w.platform === 'Android' ? 'systemPort' : 'wdaLocalPort',
      ...(w.mjpegPort === undefined ? [] : ['mjpegPort']),
    ];
    for (const f of fields) {
      const p = w[f];
      if (!Number.isInteger(p) || p < 1024 || p > 65535 || ports.has(p))
        errors.push(w.id + ':' + f);
      else ports.add(p);
    }
  }
  return errors;
}
