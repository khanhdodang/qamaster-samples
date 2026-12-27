// Test mobile switch scanning for all checkout actions
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const required = ['edit', 'remove', 'coupon', 'checkout'];
const uncovered = (selectable) => required.filter((x) => !selectable.includes(x));
assert.deepEqual(uncovered(['edit', 'coupon', 'checkout']), ['remove']);
assert.deepEqual(uncovered(required), []);
console.log('PASS: synthetic model 1022');
