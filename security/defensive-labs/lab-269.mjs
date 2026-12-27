import assert from 'node:assert/strict';

const order = { owner: 'A', quantity: 1 };
const change = (actor, q) => {
  if (actor !== order.owner) return 403;
  order.quantity = q;
  return 200;
};
assert.equal(change('B', 2), 403);
assert.equal(order.quantity, 1);
assert.equal(change('A', 2), 200);
assert.equal(order.quantity, 2);
console.log('PASS 269');
