// Pure BookCart teaching models. These never access a device, network, or cloud provider.
const nonnegative = (value, name) => {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(name);
  return value;
};
export function riskScore(impact, probability) {
  for (const n of [impact, probability])
    if (!Number.isInteger(n) || n < 1 || n > 5) throw new RangeError('score 1–5');
  return impact * probability;
}
export function schedule(tests, capacity) {
  if (!Number.isInteger(capacity) || capacity < 1) throw new RangeError('capacity');
  const lanes = Array.from({ length: capacity }, () => ({ total: 0, tests: [] }));
  for (const test of tests) {
    nonnegative(test.seconds, 'duration');
    const lane = lanes.reduce((a, b) => (a.total <= b.total ? a : b));
    lane.tests.push(test.id);
    lane.total += test.seconds;
  }
  return { lanes, seconds: Math.max(...lanes.map((l) => l.total)) };
}
export function budget(sessions, minutes, rate, retries = 0) {
  for (const n of [sessions, retries])
    if (!Number.isInteger(n) || n < 0) throw new RangeError('session count');
  nonnegative(minutes, 'minutes');
  nonnegative(rate, 'rate');
  return { minutes: (sessions + retries) * minutes, cost: (sessions + retries) * minutes * rate };
}
export function gate(results) {
  const valid = new Set(['passed', 'failed', 'skipped', 'not-run']);
  if (!results.length || results.some((row) => !valid.has(row.status)))
    throw new Error('invalid result ledger');
  const reasons = results
    .filter(
      (row) =>
        (row.critical && row.status === 'failed') || (row.required && row.status !== 'passed'),
    )
    .map((row) => row.id);
  return { decision: reasons.length ? 'hold' : 'proceed', reasons };
}
export function median(values) {
  if (!values.length) throw new RangeError('no samples');
  const sorted = [...values].map((n) => nonnegative(n, 'sample')).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
export function frameBudget(durations, hz) {
  if (!Number.isFinite(hz) || hz <= 0 || !durations.length)
    throw new RangeError('refresh rate/samples');
  const ms = 1000 / hz;
  const over = durations.filter((n) => nonnegative(n, 'frame') > ms).length;
  return { ms, over, ratio: over / durations.length };
}
export function evaluateLocator(matches) {
  if (!Array.isArray(matches)) throw new TypeError('matches');
  return matches.length === 1 ? 'unique' : matches.length ? 'ambiguous' : 'missing';
}
