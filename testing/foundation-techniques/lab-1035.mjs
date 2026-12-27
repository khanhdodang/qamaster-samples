// Calculate statement and branch coverage with a tiny executable function
// Pure local educational model; no live product or certification claim.
import assert from 'node:assert/strict';
const covered = new Set();
const shipping = (total) => {
  covered.add('init');
  let fee = 30;
  if (total >= 100) {
    covered.add('true');
    covered.add('set');
    fee = 0;
  } else covered.add('false');
  covered.add('return');
  return fee;
};
assert.equal(shipping(120), 0);
assert.equal(covered.has('false'), false);
assert.equal(shipping(99), 30);
assert.equal(covered.has('false'), true);
assert.equal(shipping(100), 0);
console.log('PASS: model 1035');
