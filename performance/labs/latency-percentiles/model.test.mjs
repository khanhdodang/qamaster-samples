import test from 'node:test';
import assert from 'node:assert/strict';
import { percentile } from './model.mjs';
test('Latency percentiles', () => {
  assert.equal(percentile([100, 200, 300, 400, 900], 95), 900);
  assert.equal(percentile([100, 200, 300, 400, 900], 50), 300);
  assert.throws(() => percentile([], 95));
});
