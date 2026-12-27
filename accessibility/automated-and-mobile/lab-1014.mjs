// Scan accessible states rather than just the initial page
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const needed = ['catalog', 'cart', 'confirm', 'invalid'];
const missing = (results) => needed.filter((s) => !(s in results));
assert.deepEqual(missing({ catalog: 'pass', cart: 'pass', confirm: 'fail' }), ['invalid']);
assert.deepEqual(missing({ catalog: 'pass', cart: 'pass', confirm: 'pass', invalid: 'pass' }), []);
console.log('PASS: synthetic model 1014');
