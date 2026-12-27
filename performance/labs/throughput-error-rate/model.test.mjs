import test from 'node:test';
import assert from 'node:assert/strict';
import { metrics } from './model.mjs';
test('Throughput and error rate', () => {
  assert.deepEqual(metrics(1000, 20, 10), { rps: 100, errorRate: 0.02 });
  assert.throws(() => metrics(10, 11, 1));
  assert.throws(() => metrics(10, 0, 0));
});
