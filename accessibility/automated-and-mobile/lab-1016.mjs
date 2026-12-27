// Build a stable accessibility violation fingerprint for regressions
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const diff = (old, current) => ({
  added: current.filter((x) => !old.includes(x)),
  resolved: old.filter((x) => !current.includes(x)),
});
assert.deepEqual(diff(['button-name:#remove'], ['image-alt:#cover']), {
  added: ['image-alt:#cover'],
  resolved: ['button-name:#remove'],
});
console.log('PASS: synthetic model 1016');
