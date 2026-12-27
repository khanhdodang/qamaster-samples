// Test sensitive HTTP cache policy independently of application caches
// Pure synthetic defensive model; no actual authorization, AT, or product release assurance.
import assert from 'node:assert/strict';
const policy = (isPrivate) => (isPrivate ? 'no-store' : 'max-age=60');
assert.equal(policy(true), 'no-store');
assert.equal(policy(false), 'max-age=60');
const retained = ['DEMO-INVOICE'];
assert.equal(
  retained.includes('DEMO-INVOICE'),
  true,
  'fixture illustrates separate storage failure',
);
console.log('PASS: synthetic model 1025');
