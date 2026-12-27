import assert from 'node:assert/strict';

const read = (actor, order) =>
  actor === order.owner ? { status: 200, body: order.id } : { status: 403, body: null };
assert.deepEqual(read('A', { id: 'B1', owner: 'B' }), { status: 403, body: null });
assert.equal(read('B', { id: 'B1', owner: 'B' }).status, 200);
console.log('PASS 97');
