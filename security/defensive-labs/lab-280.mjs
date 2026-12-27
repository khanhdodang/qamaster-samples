import assert from 'node:assert/strict';

const gate = (blocking, coverage, owner) =>
  blocking ? 'blocked' : coverage && owner ? 'ready for review' : 'inconclusive';
assert.equal(gate(true, true, true), 'blocked');
assert.equal(gate(false, false, true), 'inconclusive');
assert.equal(gate(false, true, true), 'ready for review');
console.log('PASS 280');
