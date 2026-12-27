// Verify API response field minimization for distinct roles
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const expected = { owner: ['id', 'total'], support: ['id', 'status'] };
const ok = (role, body) =>
  JSON.stringify(Object.keys(body).sort()) === JSON.stringify([...expected[role]].sort());
assert.equal(ok('owner', { id: 'D1', total: 10 }), true);
assert.equal(ok('owner', { id: 'D1', total: 10, internalNote: null }), false);
assert.equal(ok('support', { id: 'D1' }), false);
console.log('PASS: synthetic model 1008');
