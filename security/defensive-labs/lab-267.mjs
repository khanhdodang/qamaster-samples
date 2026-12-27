import assert from 'node:assert/strict';

const edges = [
  { from: 'browser', to: 'service', control: 'input validation' },
  { from: 'service', to: 'store', control: 'ownership' },
];
const evidence = ['input validation'];
assert.deepEqual(
  edges.filter((e) => !evidence.includes(e.control)).map((e) => e.control),
  ['ownership'],
);
console.log('PASS 267');
