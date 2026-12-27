// Create a safe secret-scanning regression fixture
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const scan = (path, text) =>
  text.includes('DEMO_SECRET_NOT_REAL=') ? [{ path, rule: 'demo-marker' }] : [];
assert.deepEqual(scan('config.txt', 'DEMO_SECRET_NOT_REAL=abc'), [
  { path: 'config.txt', rule: 'demo-marker' },
]);
assert.deepEqual(scan('readme', 'PUBLIC_BOOK=abc'), []);
console.log('PASS: synthetic model 1012');
