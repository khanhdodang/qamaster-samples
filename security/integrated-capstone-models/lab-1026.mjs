// Validate business-flow quota boundaries with local reservation fixtures
// Pure synthetic defensive model; no actual authorization, AT, or product release assurance.
import assert from 'node:assert/strict';
const hold = (active, id) =>
  active === id
    ? { outcome: 'existing', active }
    : active
      ? { outcome: 'deny', active }
      : { outcome: 'new', active: id };
assert.deepEqual(hold(undefined, 'R1'), { outcome: 'new', active: 'R1' });
assert.equal(hold('R1', 'R1').outcome, 'existing');
assert.equal(hold('R1', 'R2').outcome, 'deny');
console.log('PASS: synthetic model 1026');
