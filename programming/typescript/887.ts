import assert from 'node:assert/strict';
const checkout = (quantity: number) =>
  quantity > 0 ? { status: 201, orders: 1 } : { status: 422, orders: 0 };
assert.deepEqual(checkout(1), { status: 201, orders: 1 });
assert.deepEqual(checkout(0), { status: 422, orders: 0 });
console.log('PASS 887');
