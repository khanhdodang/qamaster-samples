// Lecture 504: Audit trail completeness. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const common = { correlation: 'R7', actor: 'reviewer', model: 'mock1', prompt: 'p2' };
const trail = [
  { ...common, seq: 1, event: 'request' },
  { ...common, seq: 2, event: 'approval' },
  { ...common, seq: 3, event: 'outcome' },
];
function validate(rows) {
  const allowed = ['actor', 'correlation', 'event', 'model', 'prompt', 'seq'];
  if (!rows.length) return false;
  let approved = false;
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    if (
      Object.keys(r).sort().join(',') !== allowed.join(',') ||
      r.seq !== i + 1 ||
      r.correlation !== rows[0].correlation ||
      ['actor', 'correlation', 'model', 'prompt'].some(
        (k) => typeof r[k] !== 'string' || !r[k].trim(),
      ) ||
      !['request', 'approval', 'outcome'].includes(r.event)
    )
      return false;
    if (r.event === 'approval') approved = true;
    if (r.event === 'outcome' && !approved) return false;
  }
  return rows[0].event === 'request' && rows.at(-1).event === 'outcome';
}
test('correlated sequence and approval evidence pass', () => assert.equal(validate(trail), true));
test('approval, correlation and raw data checks fail closed', () => {
  assert.equal(validate([trail[0], { ...trail[2], seq: 2 }]), false);
  assert.equal(validate([trail[0], trail[1], { ...trail[2], correlation: 'R8' }]), false);
  assert.equal(validate([trail[0], { ...trail[1], secret: 'SYNTHETIC' }, trail[2]]), false);
});
