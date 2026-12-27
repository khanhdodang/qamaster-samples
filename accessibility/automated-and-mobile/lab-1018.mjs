// Use accessible-role contracts alongside functional Playwright assertions
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const fixture = [
  { id: 'A', role: 'button', name: 'Remove Book A' },
  { id: 'B', role: 'button', name: 'Remove Book B' },
];
assert.equal(fixture.filter((x) => x.role === 'button' && x.name === 'Remove Book A').length, 1);
assert.deepEqual(
  fixture.filter((x) => x.id !== 'A').map((x) => x.id),
  ['B'],
);
console.log('PASS: synthetic model 1018');
