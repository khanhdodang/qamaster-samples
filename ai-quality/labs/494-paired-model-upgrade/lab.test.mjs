// Lecture 494: Paired model upgrade comparison. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const a = [
  { id: 'A', ok: true, critical: true },
  { id: 'B', ok: false },
  { id: 'C', ok: false },
  { id: 'D', ok: true },
];
function compare(before, after) {
  const map = new Map(after.map((r) => [r.id, r.ok]));
  if (map.size !== after.length || map.size !== before.length || before.some((r) => !map.has(r.id)))
    throw Error('case mismatch');
  let gain = 0,
    loss = 0,
    tie = 0;
  const critical = [];
  for (const r of before) {
    const next = map.get(r.id);
    if (next === r.ok) tie++;
    else if (next) gain++;
    else {
      loss++;
      if (r.critical) critical.push(r.id);
    }
  }
  return { gain, loss, tie, critical, pass: gain >= loss && !critical.length };
}
test('paired comparison records wins and serious regression', () =>
  assert.deepEqual(
    compare(a, [
      { id: 'B', ok: true },
      { id: 'A', ok: false },
      { id: 'C', ok: true },
      { id: 'D', ok: true },
    ]),
    { gain: 2, loss: 1, tie: 1, critical: ['A'], pass: false },
  ));
test('identical case set required', () =>
  assert.throws(() => compare(a, a.slice(1)), /case mismatch/));
