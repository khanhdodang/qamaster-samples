import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateThresholds } from './model.mjs';
const metrics = {
  'http_req_duration{transaction:checkout}': { p95: 1200 },
  'http_req_duration{transaction:search}': { p95: 900 },
};
test('per-transaction thresholds pass when each journey meets its own limit', () => {
  const r = evaluateThresholds(metrics, [
    { metric: 'http_req_duration{transaction:checkout}', stat: 'p95', op: '<', value: 1500 },
    { metric: 'http_req_duration{transaction:search}', stat: 'p95', op: '<', value: 800 },
  ]);
  assert.equal(r.pass, false);
  assert.deepEqual(r.failures, [
    {
      metric: 'http_req_duration{transaction:search}',
      reason: 'exceeded',
      actual: 900,
      limit: 800,
    },
  ]);
});
test('a missing tagged metric fails instead of passing silently', () => {
  const r = evaluateThresholds(metrics, [
    { metric: 'http_req_duration{transaction:payment}', stat: 'p95', op: '<', value: 2000 },
  ]);
  assert.deepEqual(r.failures, [
    { metric: 'http_req_duration{transaction:payment}', reason: 'missing' },
  ]);
});
test('the boundary follows the operator: < excludes the limit, <= includes it', () => {
  const m = { x: { p95: 800 } };
  assert.equal(
    evaluateThresholds(m, [{ metric: 'x', stat: 'p95', op: '<', value: 800 }]).pass,
    false,
  );
  assert.equal(
    evaluateThresholds(m, [{ metric: 'x', stat: 'p95', op: '<=', value: 800 }]).pass,
    true,
  );
});
