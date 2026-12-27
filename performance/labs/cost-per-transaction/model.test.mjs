import test from 'node:test';
import assert from 'node:assert/strict';
import { costPerTransaction } from './model.mjs';
test('three instances at 2 dollars an hour over 36,000 transactions an hour', () => {
  const c = costPerTransaction({
    hourlyCostPerInstance: 2,
    instances: 3,
    transactionsPerHour: 36000,
  });
  assert.ok(Math.abs(c - 6 / 36000) < 1e-15);
});
test('doubling instances doubles the cost per transaction at the same throughput', () => {
  const one = costPerTransaction({
    hourlyCostPerInstance: 2,
    instances: 3,
    transactionsPerHour: 1000,
  });
  const two = costPerTransaction({
    hourlyCostPerInstance: 2,
    instances: 6,
    transactionsPerHour: 1000,
  });
  assert.ok(Math.abs(two - 2 * one) < 1e-15);
});
test('zero throughput is rejected instead of dividing by zero', () => {
  assert.throws(() =>
    costPerTransaction({ hourlyCostPerInstance: 2, instances: 1, transactionsPerHour: 0 }),
  );
});
