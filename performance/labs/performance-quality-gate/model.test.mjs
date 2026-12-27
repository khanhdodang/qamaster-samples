import test from 'node:test';
import assert from 'node:assert/strict';
import { gate } from './model.mjs';
test('Performance quality gate', () => {
  assert.equal(gate({ p95: 800, rps: 250, errorRate: 0.01 }), true);
  assert.equal(gate({ p95: 1250, rps: 285, errorRate: 0.024 }), false);
  assert.equal(gate({ p95: NaN, rps: 300, errorRate: 0 }), false);
});
