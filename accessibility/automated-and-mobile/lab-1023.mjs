// Verify mobile large text and orientation without losing actions
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const pass = (x) => x.labelReadable && x.errorReadable && x.applyReachable && x.statePreserved;
assert.equal(
  pass({ labelReadable: true, errorReadable: true, applyReachable: true, statePreserved: true }),
  true,
);
assert.equal(
  pass({ labelReadable: true, errorReadable: false, applyReachable: true, statePreserved: false }),
  false,
);
console.log('PASS: synthetic model 1023');
