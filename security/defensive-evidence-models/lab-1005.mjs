// Translate STRIDE threat categories into defensive test objectives
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const approve = (role) => (role === 'staff' ? 'allow' : 'deny');
assert.equal(approve('shopper'), 'deny');
assert.equal(approve('staff'), 'allow');
console.log('PASS: synthetic model 1005');
