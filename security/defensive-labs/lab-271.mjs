import assert from 'node:assert/strict';

const valid = (x) =>
  Object.keys(x).length === 1 &&
  Number.isInteger(x.quantity) &&
  x.quantity >= 1 &&
  x.quantity <= 99;
assert(valid({ quantity: 2 }));
assert(!valid({ quantity: 2, priority: true }));
assert(!valid({ quantity: '2' }));
console.log('PASS 271');
