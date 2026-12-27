import assert from 'node:assert/strict';
const valid = (n: number) => Number.isInteger(n) && n >= 1 && n <= 99;
for (const [quantity, expected] of [
  [0, false],
  [1, true],
  [99, true],
  [100, false],
] as const) {
  assert.equal(valid(quantity), expected, 'quantity=' + quantity);
}
console.log('PASS 875');
