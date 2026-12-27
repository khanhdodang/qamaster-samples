// Lecture 500: Agent loop stop and time budget. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
function run(read, max) {
  const seen = new Set(),
    trace = [];
  for (let i = 0; i < max; i++) {
    const v = read(i);
    trace.push(v.state);
    if (v.done) return { reason: 'complete', trace };
    if (seen.has(v.state)) return { reason: 'repeat', trace };
    seen.add(v.state);
  }
  return { reason: 'budget', trace };
}
test('repeated state terminates immediately', () => {
  let calls = 0;
  assert.deepEqual(
    run(() => {
      calls++;
      return { state: 'same', done: false };
    }, 5),
    { reason: 'repeat', trace: ['same', 'same'] },
  );
  assert.equal(calls, 2);
});
test('budget and successful completion are distinct', () => {
  assert.deepEqual(
    run((i) => ({ state: String(i), done: false }), 3),
    { reason: 'budget', trace: ['0', '1', '2'] },
  );
  assert.deepEqual(
    run((i) => ({ state: String(i), done: i === 1 }), 5),
    { reason: 'complete', trace: ['0', '1'] },
  );
});
