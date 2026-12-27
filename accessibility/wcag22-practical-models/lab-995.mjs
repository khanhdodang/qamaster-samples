// Design non-drag pointer alternatives for reordering (WCAG 2.2)
// Pure local synthetic decision model, not browser, WCAG or assistive-technology conformance evidence.
import assert from 'node:assert/strict';
const up = (list, i) => {
  const a = [...list];
  if (i > 0) [a[i - 1], a[i]] = [a[i], a[i - 1]];
  return a;
};
assert.deepEqual(up(up(['A', 'B', 'C'], 2), 1), ['C', 'A', 'B']);
assert.deepEqual(up(['A', 'B', 'C'], 0), ['A', 'B', 'C']);
console.log('PASS: synthetic model 995');
