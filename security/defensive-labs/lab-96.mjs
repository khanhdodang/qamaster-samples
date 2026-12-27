import assert from 'node:assert/strict';

const status = (identity, role) => (!identity ? 401 : role === 'manager' ? 200 : 403);
assert.equal(status(false, 'manager'), 401);
assert.equal(status(true, 'customer'), 403);
assert.equal(status(true, 'manager'), 200);
console.log('PASS 96');
