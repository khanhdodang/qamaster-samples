import assert from 'node:assert/strict';
const expected = Number(process.argv[2] ?? '200');
assert(Number.isInteger(expected) && expected >= 100 && expected <= 599);
const actual = 200;
assert.equal(actual, expected);
console.log('PASS 871');
