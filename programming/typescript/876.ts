import assert from 'node:assert/strict';
const cart = (quantity = 1) => ({ item: { sku: 'BOOK-1', quantity } });
const first = cart();
const second = cart();
first.item.quantity = 5;
assert.equal(second.item.quantity, 1);
console.log('PASS 876');
