import assert from 'node:assert/strict';

const expected = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
const mismatch = (actual) => Object.keys(expected).filter((k) => actual[k] !== expected[k]);
assert.deepEqual(mismatch(expected), []);
assert.deepEqual(mismatch({ 'x-content-type-options': 'nosniff' }), ['cache-control']);
console.log('PASS 278');
