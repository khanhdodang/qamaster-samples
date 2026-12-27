// Lecture 339: Idempotent agent recovery. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const store = new Map();
let creates = 0;
function create(key) {
  if (!store.has(key)) store.set(key, { id: 'D' + ++creates });
  return store.get(key);
}
function recover(key, lookup) {
  const r = lookup(key);
  if (r.kind === 'present') return { status: 'recovered', draft: r.draft };
  if (r.kind === 'absent') return { status: 'retried', draft: create(key) };
  return { status: 'escalate' };
}
test('timeout after commit recovers same draft without duplicate', () => {
  store.clear();
  creates = 0;
  const draft = create('op1');
  assert.deepEqual(
    recover('op1', (k) => ({ kind: 'present', draft: store.get(k) })),
    { status: 'recovered', draft },
  );
  assert.equal(creates, 1);
});
test('confirmed absence may retry; ambiguous lookup must stop', () => {
  store.clear();
  creates = 0;
  assert.deepEqual(
    recover('op2', () => ({ kind: 'unknown' })),
    { status: 'escalate' },
  );
  assert.equal(creates, 0);
  assert.equal(recover('op2', () => ({ kind: 'absent' })).status, 'retried');
  assert.equal(creates, 1);
});
