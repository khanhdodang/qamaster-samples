import assert from 'node:assert/strict';

const threats = [
  { asset: 'order', control: 'ownership', owner: 'checkout' },
  { asset: 'address', control: 'projection', owner: '' },
];
assert.deepEqual(
  threats.filter((t) => !t.control || !t.owner).map((t) => t.asset),
  ['address'],
);
console.log('PASS 431');
