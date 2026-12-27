// Exercise TalkBack linear navigation through a mobile checkout
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const expected = ['Address', 'Quantity 2', 'Total 20', 'Place Order'];
const missing = (observed) => expected.filter((x) => !observed.includes(x));
assert.deepEqual(missing(['Address', 'Quantity 1', 'Total 20']), ['Quantity 2', 'Place Order']);
console.log('PASS: synthetic model 1020');
