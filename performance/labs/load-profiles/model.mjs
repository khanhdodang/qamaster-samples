export function profile(kind, baseline, peak) {
  if (
    !Number.isSafeInteger(baseline) ||
    !Number.isSafeInteger(peak) ||
    baseline < 0 ||
    peak <= baseline
  )
    throw Error('Invalid VUs');
  switch (kind) {
    case 'load':
      return [0, baseline, baseline, baseline, 0];
    case 'stress':
      return [0, baseline, Math.floor(baseline + (peak - baseline) / 2), peak, 0];
    case 'spike':
      return [baseline, baseline, peak, baseline, baseline];
    default:
      throw Error('Unknown profile');
  }
}
