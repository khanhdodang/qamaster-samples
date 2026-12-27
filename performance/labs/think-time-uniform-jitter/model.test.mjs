import test from 'node:test';
import assert from 'node:assert/strict';
import { thinkTime, meanOf } from './model.mjs';
test('the midpoint random value returns the mean pause', () => {
  assert.equal(thinkTime(3, 1, 0.5), 3);
});
test('the extremes return mean minus and mean plus the spread', () => {
  assert.equal(thinkTime(3, 1, 0), 2);
  assert.ok(Math.abs(thinkTime(3, 1, 0.999999) - 4) < 1e-5);
});
test('a pause is never negative, even with a large spread', () => {
  assert.equal(thinkTime(1, 5, 0), 0);
});
test('symmetric samples average to the mean', () => {
  const samples = [0.1, 0.3, 0.5, 0.7, 0.9].map((u) => thinkTime(3, 1, u));
  assert.ok(Math.abs(meanOf(samples) - 3) < 1e-12);
});
