// Verify accessibility scan scope and exclusion accountability
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const covered = (required, scanned) => required.filter((x) => !scanned.includes(x));
assert.deepEqual(covered(['header', 'checkout', 'footer'], ['checkout']), ['header', 'footer']);
assert.deepEqual(covered(['header', 'checkout', 'footer'], ['header', 'checkout', 'footer']), []);
console.log('PASS: synthetic model 1017');
