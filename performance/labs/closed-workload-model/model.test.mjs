import test from 'node:test';
import assert from 'node:assert/strict';
import { throughput } from './model.mjs';
test('Closed workload model', () => {
  assert.ok(Math.abs(throughput(1000, 0.5, 3) - 285.7142857) < 0.0001);
  assert.throws(() => throughput(100, 0, 0));
});
