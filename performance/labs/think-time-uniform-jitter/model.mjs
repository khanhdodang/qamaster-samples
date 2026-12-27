// u is a uniform random number in [0, 1). Returns mean ± spread, never negative.
export function thinkTime(mean, spread, u) {
  if (!(mean >= 0) || !(spread >= 0) || !(u >= 0 && u < 1))
    throw new Error('invalid think-time input');
  return Math.max(0, mean + spread * (2 * u - 1));
}
export function meanOf(values) {
  if (values.length === 0) throw new Error('no samples');
  return values.reduce((s, v) => s + v, 0) / values.length;
}
