import assert from 'node:assert/strict';
const actual = ['B', 'A'];
const expected = ['A', 'B'];
assert.deepEqual([...actual].sort(), [...expected].sort());
assert.deepEqual(actual, ['B', 'A']);
console.log('PASS 877');
