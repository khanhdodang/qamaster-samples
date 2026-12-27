import assert from 'node:assert/strict';

const result = (identity, owner) =>
  !identity
    ? { status: 401, body: null }
    : !owner
      ? { status: 403, body: null }
      : { status: 200, body: { id: 'O1' } };
assert.deepEqual(result(true, false), { status: 403, body: null });
assert.equal(result(false, true).status, 401);
assert.equal(result(true, true).body.id, 'O1');
console.log('PASS 276');
