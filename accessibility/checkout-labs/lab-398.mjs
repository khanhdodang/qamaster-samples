import assert from 'node:assert/strict';

const observations = [
  { done: true, assisted: false },
  { done: true, assisted: true },
  { done: false, assisted: false },
];
assert.equal(observations.filter((x) => x.done && !x.assisted).length, 1);
assert.equal(observations.filter((x) => x.done && x.assisted).length, 1);
console.log('PASS 398');
