import assert from 'node:assert/strict';
function isCart(x: unknown): x is { quantity: number } {
  return (
    typeof x === 'object' &&
    x !== null &&
    'quantity' in x &&
    typeof x.quantity === 'number' &&
    Number.isInteger(x.quantity) &&
    x.quantity >= 0
  );
}
assert(isCart(JSON.parse('{"quantity":2}')));
assert(!isCart(JSON.parse('{"quantity":"2"}')));
console.log('PASS 873');
