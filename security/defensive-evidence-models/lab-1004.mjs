// Map data flows and trust boundaries for a checkout service
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const crosses = (a, b) => a !== b;
assert.equal(crosses('external', 'internal'), true);
assert.equal(crosses('internal', 'internal'), false);
console.log('PASS: synthetic model 1004');
