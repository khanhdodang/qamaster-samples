// Lecture 338: Least-privilege tool permissions. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const audit = [],
  effects = [];
function execute(tool, approved = false) {
  const allow =
    tool === 'search' || tool === 'draft' || (tool === 'publishDraft' && approved === true);
  audit.push({ tool, approved, decision: allow ? 'allow' : 'deny' });
  if (allow) effects.push(tool);
  return allow;
}
test('least privilege enforced before executor', () => {
  audit.length = effects.length = 0;
  assert.equal(execute('search'), true);
  assert.equal(execute('deploy', true), false);
  assert.equal(execute('publishDraft'), false);
  assert.deepEqual(effects, ['search']);
  assert.equal(execute('publishDraft', true), true);
  assert.deepEqual(
    audit.map((x) => x.decision),
    ['allow', 'deny', 'deny', 'allow'],
  );
});
test('unknown tools fail closed', () => assert.equal(execute('unknown', true), false));
