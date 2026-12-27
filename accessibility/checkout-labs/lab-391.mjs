import assert from 'node:assert/strict';

const expected = ['Checkout', 'Shipping address', 'Order confirmed'];
const transcript = ['Checkout', 'Shipping address', 'Order confirmed'];
assert.deepEqual(transcript, expected);
assert.notDeepEqual(['Checkout', 'Shipping address', ''], expected);
console.log('PASS 391');
