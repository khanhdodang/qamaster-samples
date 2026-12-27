// Capstone: create safe security and accessibility defect evidence
// Pure synthetic defensive model; no actual authorization, AT, or product release assurance.
import assert from 'node:assert/strict';
const required = ['revision', 'fixture', 'expected', 'actual', 'scope', 'retest'];
const missing = (r) => required.filter((k) => !r[k]);
assert.deepEqual(
  missing({
    revision: 'R1',
    fixture: 'DEMO',
    expected: 'deny',
    actual: 'allow',
    scope: 'local',
    retest: 'both roles',
  }),
  [],
);
assert.deepEqual(missing({ revision: 'R1' }), ['fixture', 'expected', 'actual', 'scope', 'retest']);
console.log('PASS: synthetic model 1030');
