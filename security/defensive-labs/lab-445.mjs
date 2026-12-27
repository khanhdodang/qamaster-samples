import assert from 'node:assert/strict';

const needs = [
  'scope',
  'authorization',
  'privacy',
  'dependencies',
  'keyboard',
  'screen-reader',
  'contrast',
];
const review = (e, blockers) =>
  blockers ? 'blocked' : needs.every((k) => e[k] === 'pass') ? 'ready for review' : 'inconclusive';
const e = Object.fromEntries(needs.map((k) => [k, 'pass']));
assert.equal(review(e, 0), 'ready for review');
assert.equal(review({ ...e, 'screen-reader': 'pending' }, 0), 'inconclusive');
assert.equal(review(e, 1), 'blocked');
console.log('PASS 445');
