// Prioritize threat scenarios using a transparent risk matrix
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const rank = (l, i) => (l * i >= 6 ? 'high' : l * i >= 3 ? 'medium' : 'low');
assert.equal(rank(3, 2), 'high');
assert.equal(rank(1, 3), 'medium');
assert.equal(rank(1, 2), 'low');
console.log('PASS: synthetic model 1006');
