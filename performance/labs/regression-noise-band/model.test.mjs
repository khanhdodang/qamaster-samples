import test from 'node:test';
import assert from 'node:assert/strict';
import { isRegression } from './model.mjs';
const baseline = [740, 760, 780, 750, 770];
test('two candidate runs both above the band and the minimum increase is a regression', () => {
  assert.equal(isRegression({ baseline, candidate: [1000, 1010] }), true);
});
test('a rise inside the minimum relative increase is not flagged', () => {
  assert.equal(isRegression({ baseline, candidate: [790, 800] }), false);
});
test('one noisy run above the band is not enough to flag a regression', () => {
  assert.equal(isRegression({ baseline, candidate: [850, 790] }), false);
});
test('empty inputs are rejected', () => {
  assert.throws(() => isRegression({ baseline: [], candidate: [1] }));
});
