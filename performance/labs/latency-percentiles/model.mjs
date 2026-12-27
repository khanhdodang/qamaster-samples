export function percentile(values, p) {
  if (
    !values.length ||
    !Number.isFinite(p) ||
    p <= 0 ||
    p > 100 ||
    values.some((v) => !Number.isFinite(v) || v < 0)
  )
    throw Error('Invalid sample');
  return [...values].sort((a, b) => a - b)[Math.ceil((p / 100) * values.length) - 1];
}
