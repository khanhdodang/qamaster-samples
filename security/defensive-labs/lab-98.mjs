import assert from 'node:assert/strict';

const valid = (n) => Number.isInteger(n) && n >= 1 && n <= 99;
for (const [n, want] of [
  [1, true],
  [99, true],
  [0, false],
  [100, false],
  ['2', false],
  [1.5, false],
])
  assert.equal(valid(n), want);
console.log('PASS 98');
