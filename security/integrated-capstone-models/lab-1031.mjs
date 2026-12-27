// Capstone: retest remediation without losing previous working paths
// Pure synthetic defensive model; no actual authorization, AT, or product release assurance.
import assert from 'node:assert/strict';
const status = (results) =>
  ['denyWrong', 'allowOwner', 'keyboardClose', 'mouseClose'].every((k) => results[k] === 'pass');
assert.equal(
  status({ denyWrong: 'pass', allowOwner: 'fail', keyboardClose: 'pass', mouseClose: 'pass' }),
  false,
);
assert.equal(
  status({ denyWrong: 'pass', allowOwner: 'pass', keyboardClose: 'pass', mouseClose: 'pass' }),
  true,
);
console.log('PASS: synthetic model 1031');
