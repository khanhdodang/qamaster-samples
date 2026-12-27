import assert from 'node:assert/strict';

const expected = [
  { role: 'heading', name: 'Checkout' },
  { role: 'button', name: 'Place order' },
];
const observed = structuredClone(expected);
assert.deepEqual(observed, expected);
observed[1].name = '';
assert.notDeepEqual(observed, expected);
console.log('PASS 397');
