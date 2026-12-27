import assert from 'node:assert/strict';

const required = ['keyboard', 'screen reader', 'contrast', 'reflow', 'automation'];
export function decide(evidence, blockers) {
  if (blockers > 0 || evidence.some((row) => row.result === 'fail')) return 'blocked';
  return required.every((task) =>
    evidence.some(
      (row) =>
        row.task === task &&
        row.result === 'pass' &&
        typeof row.environment === 'string' &&
        row.environment.trim() &&
        typeof row.observation === 'string' &&
        row.observation.trim(),
    ),
  )
    ? 'ready for review'
    : 'inconclusive';
}
// Synthetic records exercise the decision rule, not browser accessibility.
const complete = required.map((task) => ({
  task,
  result: 'pass',
  environment: 'synthetic fixture',
  observation: 'illustrative result',
}));
assert.equal(decide(complete, 1), 'blocked');
assert.equal(decide(complete.slice(-1), 0), 'inconclusive');
assert.equal(decide(complete, 0), 'ready for review');
assert.equal(
  decide(
    complete.map((row) => (row.task === 'keyboard' ? { ...row, result: 'fail' } : row)),
    0,
  ),
  'blocked',
);
assert.equal(
  decide(
    complete.map((row) => (row.task === 'reflow' ? { ...row, observation: '' } : row)),
    0,
  ),
  'inconclusive',
);
assert.equal(
  decide(
    complete.map((row) => (row.task === 'screen reader' ? { ...row, result: 'not run' } : row)),
    0,
  ),
  'inconclusive',
);
console.log('PASS 400');
