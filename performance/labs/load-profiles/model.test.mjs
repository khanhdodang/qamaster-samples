import test from 'node:test';
import assert from 'node:assert/strict';
import { profile } from './model.mjs';
test('Load, stress and spike profiles', () => {
  assert.deepEqual(profile('load', 10, 50), [0, 10, 10, 10, 0]);
  assert.deepEqual(profile('stress', 10, 50), [0, 10, 30, 50, 0]);
  assert.deepEqual(profile('spike', 10, 50), [10, 10, 50, 10, 10]);
  assert.throws(() => profile('spike', 50, 10));
});
