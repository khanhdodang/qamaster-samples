// Design error-guessing tests from a defect history
// Pure local educational model; no live product or certification claim.
import assert from 'node:assert/strict';
const apply = (total, code, used) =>
  code === 'SAVE10' && !used ? { total: total - 10, used: true } : { total, used };
const once = apply(100, 'SAVE10', false);
assert.deepEqual(once, { total: 90, used: true });
assert.deepEqual(apply(once.total, 'SAVE10', once.used), once);
assert.equal(apply(100, 'EXPIRED', false).total, 100);
console.log('PASS: model 1036');
