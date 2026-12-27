import assert from 'node:assert/strict';
const subtotal = (items: { cents: number; quantity: number }[]) =>
  items.reduce((sum, i) => sum + i.cents * i.quantity, 0);
assert.equal(
  subtotal([
    { cents: 199, quantity: 2 },
    { cents: 250, quantity: 1 },
  ]),
  648,
);
assert.equal(subtotal([]), 0);
console.log('PASS 884');
