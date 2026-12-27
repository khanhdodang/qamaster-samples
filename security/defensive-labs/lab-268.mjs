import assert from 'node:assert/strict';

const decision = (proof) =>
  proof === true
    ? { status: 200, message: 'Signed in' }
    : { status: 401, message: 'Sign-in failed' };
assert.deepEqual(decision(false), decision(undefined));
assert.equal(decision(true).status, 200);
console.log('PASS 268');
