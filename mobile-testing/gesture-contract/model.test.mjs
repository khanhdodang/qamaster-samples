import test from 'node:test';
import assert from 'node:assert/strict';
import { classify, hit } from './model.mjs';
test('just below swipe and long press boundary is tap', () =>
  assert.equal(classify(39, 0, 499), 'tap'));
test('swipe threshold wins and diagonal distance is used', () => {
  assert.equal(classify(40, 0, 500), 'swipe');
  assert.equal(classify(24, 32, 1), 'swipe');
});
test('long press threshold inclusive', () => assert.equal(classify(0, 0, 500), 'long-press'));
test('target uses half-open geometry and rejects invalid inputs', () => {
  const r = { x: 10, y: 20, w: 48, h: 48 };
  assert.equal(hit(r, 10, 20), true);
  assert.equal(hit(r, 58, 20), false);
  assert.throws(() => classify(NaN, 0, 1));
  assert.throws(() => hit({ ...r, w: -1 }, 10, 20));
});
