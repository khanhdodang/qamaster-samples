import assert from 'node:assert/strict';

const counts = new Map();
const take = (id, window) => {
  const k = id + ':' + window,
    n = counts.get(k) ?? 0;
  if (n >= 3) return 429;
  counts.set(k, n + 1);
  return 200;
};
assert.deepEqual(
  [1, 2, 3, 4].map(() => take('A', 0)),
  [200, 200, 200, 429],
);
assert.equal(take('B', 0), 200);
assert.equal(take('A', 1), 200);
console.log('PASS 277');
