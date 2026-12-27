// Fictional BookCart canary evidence. This is a recommendation only, never deploys or rolls back.
export const policy = Object.freeze({
  minRequests: 100,
  maxErrorRate: 0.02,
  maxRateIncrease: 0.01,
  maxP95Ms: 500,
});
export const baseline = Object.freeze({
  revision: 'stable',
  window: '10:00–10:05',
  requests: 200,
  errors: 1,
  p95Ms: 250,
  health: 'passed',
  checkout: 'passed',
});
export const candidate = Object.freeze({
  revision: 'candidate',
  window: '10:00–10:05',
  requests: 200,
  errors: 2,
  p95Ms: 300,
  health: 'passed',
  checkout: 'passed',
});
const validMetrics = (x) =>
  Number.isInteger(x.requests) &&
  x.requests >= 0 &&
  Number.isInteger(x.errors) &&
  x.errors >= 0 &&
  x.errors <= x.requests &&
  Number.isFinite(x.p95Ms) &&
  x.p95Ms >= 0;
export function gate(stable, next, expectedRevision, p = policy) {
  const missing = [],
    failures = [];
  if (
    next.revision !== expectedRevision ||
    !stable.revision ||
    !next.revision ||
    stable.revision === next.revision
  )
    missing.push('revision evidence mismatch');
  if (!next.window || next.window !== stable.window) missing.push('unaligned observation window');
  const valid = validMetrics(stable) && validMetrics(next);
  if (!valid) missing.push('invalid counters or latency');
  else if (stable.requests < p.minRequests || next.requests < p.minRequests)
    missing.push('insufficient traffic');
  const metricReady = !missing.length && valid;
  // Critical smoke observations must belong to the candidate revision.
  if (next.revision === expectedRevision) {
    for (const field of ['health', 'checkout']) {
      if (next[field] === 'failed') failures.push(field + ' failed');
      else if (next[field] !== 'passed') missing.push(field + ' evidence missing');
    }
  }
  let errorRate = null,
    stableErrorRate = null;
  if (metricReady) {
    errorRate = next.errors / next.requests;
    stableErrorRate = stable.errors / stable.requests;
    if (errorRate > p.maxErrorRate) failures.push('absolute error rate exceeded');
    if (errorRate - stableErrorRate > p.maxRateIncrease + 1e-12)
      failures.push('error rate regression exceeded');
    if (next.p95Ms > p.maxP95Ms) failures.push('p95 exceeded');
  }
  return {
    decision: failures.length
      ? 'ROLLBACK_RECOMMENDATION'
      : missing.length
        ? 'HOLD'
        : 'PROMOTE_CANDIDATE',
    missing,
    failures,
    errorRate,
    stableErrorRate,
  };
}
export function verifyRollback(evidence, stableRevision) {
  return (
    evidence.revision === stableRevision &&
    evidence.health === 'passed' &&
    evidence.checkout === 'passed' &&
    evidence.dataReconciled === true
  );
}
