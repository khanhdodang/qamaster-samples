// Triage axe incomplete results and manual-review evidence
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const gate = (violations, incomplete, reviewed) => violations === 0 && incomplete === reviewed;
assert.equal(gate(0, 2, 1), false);
assert.equal(gate(0, 2, 2), true);
assert.equal(gate(1, 0, 0), false);
console.log('PASS: synthetic model 1015');
