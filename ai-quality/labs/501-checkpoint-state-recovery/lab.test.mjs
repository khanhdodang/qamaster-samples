// Lecture 501: Checkpointed agent state recovery. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const plan = ['read', 'draft', 'review'],
  executed = [];
function resume(checkpoint) {
  if (
    checkpoint.version !== 2 ||
    !Array.isArray(checkpoint.done) ||
    new Set(checkpoint.done).size !== checkpoint.done.length ||
    checkpoint.done.some((id, i) => id !== plan[i])
  )
    throw Error('invalid checkpoint');
  const done = [...checkpoint.done];
  for (const id of plan.slice(done.length)) {
    executed.push(id);
    done.push(id);
  }
  return { version: 2, done };
}
test('checkpoint skips already committed read', () => {
  executed.length = 0;
  const result = resume({ version: 2, done: ['read'] });
  assert.deepEqual(executed, ['draft', 'review']);
  assert.deepEqual(result.done, plan);
  assert.deepEqual(resume(result), result);
  assert.equal(executed.length, 2);
});
test('stale, out-of-order and duplicate checkpoints rejected', () => {
  for (const c of [
    { version: 1, done: ['read'] },
    { version: 2, done: ['draft'] },
    { version: 2, done: ['read', 'read'] },
  ])
    assert.throws(() => resume(c), /invalid checkpoint/);
});
