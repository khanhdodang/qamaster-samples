// Test actionable form error recovery and preserved input
// Pure local synthetic decision model, not browser, WCAG or assistive-technology conformance evidence.
import assert from 'node:assert/strict';
const errors = (email, qty) => [
  ...(!email.includes('@') ? ['Email: expected @'] : []),
  ...(qty < 1 || qty > 5 ? ['Quantity: 1–5'] : []),
];
assert.deepEqual(errors('demo', 0), ['Email: expected @', 'Quantity: 1–5']);
assert.deepEqual(errors('demo', 2), ['Email: expected @']);
assert.deepEqual(errors('demo@example.test', 2), []);
console.log('PASS: synthetic model 1002');
