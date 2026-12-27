// Compose automated and manual accessibility gates for a release
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const gate = (lanes, rev) =>
  lanes.length === 4 && lanes.every((x) => x.rev === rev && x.result === 'pass');
assert.equal(
  gate(
    [
      { rev: 'R2', result: 'pass' },
      { rev: 'R2', result: 'pass' },
      { rev: 'R2', result: 'unrun' },
      { rev: 'R1', result: 'pass' },
    ],
    'R2',
  ),
  false,
);
assert.equal(
  gate(
    Array.from({ length: 4 }, () => ({ rev: 'R2', result: 'pass' })),
    'R2',
  ),
  true,
);
console.log('PASS: synthetic model 1019');
