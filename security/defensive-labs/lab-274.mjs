import assert from 'node:assert/strict';

const decide = (sameOrigin, proof) =>
  sameOrigin && proof ? { status: 201, orders: 1 } : { status: 403, orders: 0 };
assert.deepEqual(decide(true, false), { status: 403, orders: 0 });
assert.equal(decide(false, true).orders, 0);
assert.equal(decide(true, true).orders, 1);
console.log('PASS 274');
