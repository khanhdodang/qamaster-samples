// Validate redundant entry in a multi-step checkout
// Pure local synthetic decision model, not browser, WCAG or assistive-technology conformance evidence.
import assert from 'node:assert/strict';
const billing = (delivery, choice, other) => (choice === 'same' ? delivery : other);
assert.equal(billing('DEMO-10', 'same', 'DEMO-09'), 'DEMO-10');
assert.equal(billing('DEMO-10', 'different', 'DEMO-09'), 'DEMO-09');
console.log('PASS: synthetic model 996');
