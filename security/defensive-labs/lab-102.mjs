import assert from 'node:assert/strict';

const relevant = ['access-control', 'data-protection', 'dependency-review'];
const evidence = new Set(['data-protection', 'dependency-review']);
assert.deepEqual(
  relevant.filter((x) => !evidence.has(x)),
  ['access-control'],
);
console.log('PASS 102');
