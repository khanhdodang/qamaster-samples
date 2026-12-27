// Trace threat mitigations to test evidence and release gates
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const gate = (cases, rev) =>
  ['allow', 'deny'].every((k) =>
    cases.some((c) => c.kind === k && c.rev === rev && c.result === 'pass'),
  );
assert.equal(
  gate(
    [
      { kind: 'allow', rev: 'R2', result: 'pass' },
      { kind: 'deny', rev: 'R1', result: 'pass' },
    ],
    'R2',
  ),
  false,
);
assert.equal(
  gate(
    [
      { kind: 'allow', rev: 'R2', result: 'pass' },
      { kind: 'deny', rev: 'R2', result: 'pass' },
    ],
    'R2',
  ),
  true,
);
console.log('PASS: synthetic model 1007');
