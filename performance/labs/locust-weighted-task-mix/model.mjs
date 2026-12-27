export function expectedShares(weights) {
  const names = Object.keys(weights);
  const total = names.reduce((s, n) => s + weights[n], 0);
  if (total <= 0) throw new Error('weights must sum to a positive value');
  return Object.fromEntries(names.map((n) => [n, weights[n] / total]));
}
export function observedShares(counts) {
  const names = Object.keys(counts);
  const total = names.reduce((s, n) => s + counts[n], 0);
  if (total <= 0) throw new Error('no task executions recorded');
  return Object.fromEntries(names.map((n) => [n, counts[n] / total]));
}
export function maxDeviation(expected, observed) {
  return Math.max(...Object.keys(expected).map((n) => Math.abs(expected[n] - (observed[n] ?? 0))));
}
