import test from 'node:test';
import assert from 'node:assert/strict';
import { baseline, candidate, gate, verifyRollback } from './gate.mjs';
test('aligned well-sampled windows satisfy all illustrative gates', () => {
  const r = gate(baseline, candidate, 'candidate');
  assert.equal(r.decision, 'PROMOTE_CANDIDATE');
  assert.equal(r.errorRate, 0.01);
  assert.equal(r.stableErrorRate, 0.005);
});
test('critical checkout failure recommends rollback regardless of low volume', () => {
  const r = gate(
    baseline,
    { ...candidate, requests: 20, errors: 0, checkout: 'failed' },
    'candidate',
  );
  assert.equal(r.decision, 'ROLLBACK_RECOMMENDATION');
  assert.ok(r.failures.includes('checkout failed'));
  assert.ok(r.missing.includes('insufficient traffic'));
});
test('missing, stale or misaligned evidence holds rather than passing', () => {
  assert.equal(gate(baseline, { ...candidate, checkout: 'not-run' }, 'candidate').decision, 'HOLD');
  assert.equal(
    gate(baseline, { ...candidate, revision: 'old', checkout: 'failed' }, 'candidate').decision,
    'HOLD',
  );
  assert.equal(
    gate(baseline, { ...candidate, window: '10:05–10:10' }, 'candidate').decision,
    'HOLD',
  );
});
test('insufficient traffic and invalid counters hold', () => {
  assert.equal(
    gate(baseline, { ...candidate, requests: 10, errors: 0 }, 'candidate').decision,
    'HOLD',
  );
  assert.equal(
    gate(baseline, { ...candidate, requests: 10, errors: 11 }, 'candidate').decision,
    'HOLD',
  );
});
test('relative degradation can fail even when absolute rate passes', () => {
  const r = gate({ ...baseline, errors: 0 }, { ...candidate, errors: 3 }, 'candidate');
  assert.equal(r.decision, 'ROLLBACK_RECOMMENDATION');
  assert.deepEqual(r.failures, ['error rate regression exceeded']);
});
test('tail latency and absolute error rate independently fail', () => {
  assert.ok(
    gate(baseline, { ...candidate, p95Ms: 501 }, 'candidate').failures.includes('p95 exceeded'),
  );
  assert.ok(
    gate(baseline, { ...candidate, errors: 5 }, 'candidate').failures.includes(
      'absolute error rate exceeded',
    ),
  );
});
test('valid observed metric failure remains visible despite missing smoke', () => {
  const r = gate(baseline, { ...candidate, p95Ms: 600, checkout: 'not-run' }, 'candidate');
  assert.equal(r.decision, 'ROLLBACK_RECOMMENDATION');
  assert.ok(r.failures.includes('p95 exceeded'));
  assert.ok(r.missing.includes('checkout evidence missing'));
});
test('rollback execution must restore exact version, critical flows and reconcile data', () => {
  const e = { revision: 'stable', health: 'passed', checkout: 'passed', dataReconciled: true };
  assert.equal(verifyRollback(e, 'stable'), true);
  for (const changed of [
    { revision: 'candidate' },
    { checkout: 'not-run' },
    { dataReconciled: false },
  ])
    assert.equal(verifyRollback({ ...e, ...changed }, 'stable'), false);
});
