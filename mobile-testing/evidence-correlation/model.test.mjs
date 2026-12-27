import test from 'node:test';
import assert from 'node:assert/strict';
import { report } from './model.mjs';
const rows = [
  { runId: 'R1', eventId: 'E2', timeMs: 4, result: 'pass', payload: 'synthetic-only' },
  { runId: 'R2', eventId: 'E3', timeMs: 1, result: 'fail' },
  { runId: 'R1', eventId: 'E1', timeMs: 1, result: 'pending' },
];
test('selected run is sorted without unrelated events', () =>
  assert.deepEqual(
    report(rows, 'R1').map((r) => r.eventId),
    ['E1', 'E2'],
  ));
test('allowlisted fields only and no input mutation', () => {
  const before = structuredClone(rows);
  const out = report(rows, 'R1');
  assert.deepEqual(Object.keys(out[1]), ['runId', 'eventId', 'timeMs', 'result']);
  assert.deepEqual(rows, before);
});
test('duplicate IDs and malformed times reject', () => {
  assert.throws(() => report([...rows, rows[0]], 'R1'));
  assert.throws(() => report([{ ...rows[0], timeMs: NaN }], 'R1'));
});
test('unknown result and invalid run reject', () => {
  assert.throws(() => report([{ ...rows[0], result: 'unknown' }], 'R1'));
  assert.throws(() => report(rows, 'bad'));
  assert.deepEqual(report(rows, 'R3'), []);
});
