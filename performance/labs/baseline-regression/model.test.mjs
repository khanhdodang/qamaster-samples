import test from 'node:test';
import assert from 'node:assert/strict';
import { compare } from './model.mjs';
test('Baseline regression comparison', () => {
  assert.deepEqual(compare(200, 220, 10), { changePct: 10, pass: true });
  assert.deepEqual(compare(200, 250, 10), { changePct: 25, pass: false });
  assert.deepEqual(compare(200, 180, 10), { changePct: -10, pass: true });
  assert.throws(() => compare(0, 100, 10));
});
