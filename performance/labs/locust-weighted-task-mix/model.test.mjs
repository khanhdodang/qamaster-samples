import test from 'node:test';
import assert from 'node:assert/strict';
import { expectedShares, observedShares, maxDeviation } from './model.mjs';
const weights = { browse: 40, search: 25, checkout: 7 };
test('expected shares come from the weights and sum to one', () => {
  const e = expectedShares(weights);
  assert.ok(Math.abs(e.browse - 40 / 72) < 1e-12);
  assert.ok(Math.abs(Object.values(e).reduce((s, v) => s + v, 0) - 1) < 1e-12);
});
test('observed shares reflect the counts actually executed', () => {
  const o = observedShares({ browse: 400, search: 250, checkout: 70 });
  assert.equal(o.checkout, 70 / 720);
});
test('a short run can drift from the weights, and the deviation shows it', () => {
  const d = maxDeviation(
    expectedShares(weights),
    observedShares({ browse: 22, search: 14, checkout: 4 }),
  );
  assert.ok(d < 0.02);
  assert.ok(
    maxDeviation(
      expectedShares(weights),
      observedShares({ browse: 10, search: 10, checkout: 10 }),
    ) > 0.2,
  );
});
test('invalid weights or empty runs are rejected', () => {
  assert.throws(() => expectedShares({ a: 0 }));
  assert.throws(() => observedShares({}));
});
