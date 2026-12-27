import assert from 'node:assert/strict';

const expected = ['name', 'address', 'submit'];
const observed = ['name', 'address', 'submit'];
assert.deepEqual(observed, expected);
assert.deepEqual([...observed].reverse(), ['submit', 'address', 'name']);
assert.notDeepEqual(['name', 'hidden', 'address', 'submit'], expected);
console.log('PASS 389');
