import assert from 'node:assert/strict';

const classify = (f) =>
  f.reachable === true
    ? 'prioritize'
    : f.reachable === false && f.reviewed
      ? 'document rationale'
      : 'investigate';
assert.equal(classify({ reachable: true }), 'prioritize');
assert.equal(classify({ reachable: null }), 'investigate');
assert.equal(classify({ reachable: false, reviewed: false }), 'investigate');
console.log('PASS 441');
