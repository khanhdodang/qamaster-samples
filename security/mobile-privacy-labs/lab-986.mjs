// Verify mobile secrets and key invalidation recovery
// Pure local synthetic policy model, not native security evidence.
import assert from 'node:assert/strict';
const next = (key) => (key === 'available' ? 'open' : key === 'invalidated' ? 'sign-in' : 'retry');
assert.equal(next('available'), 'open');
assert.equal(next('invalidated'), 'sign-in');
assert.equal(next('temporary'), 'retry');
console.log('PASS: synthetic model 986');
