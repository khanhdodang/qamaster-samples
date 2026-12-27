import test from 'node:test';
import assert from 'node:assert/strict';
import { gate } from './model.mjs';
const rows = [
  { id: 'A1', platform: 'android', critical: true, status: 'pass' },
  { id: 'I1', platform: 'ios', critical: true, status: 'blocked' },
  { id: 'A2', platform: 'android', critical: false, status: 'pass' },
  { id: 'I2', platform: 'ios', critical: false, status: 'fail' },
];
test('denominators exclude blocked from execution and pass', () => {
  const r = gate(rows);
  assert.equal(r.executed, 3);
  assert.equal(r.executionRate, 0.75);
  assert.equal(r.passRate, 2 / 3);
});
test('blocked required critical case is no-go', () => {
  const r = gate(rows);
  assert.equal(r.criticalGatePass, false);
  assert.deepEqual(r.gaps, ['ios']);
  assert.deepEqual(r.blocking, ['I1']);
});
test('critical gate can pass with explicitly reported noncritical failure', () => {
  const r = gate(rows.map((x) => (x.id === 'I1' ? { ...x, status: 'pass' } : x)));
  assert.equal(r.criticalGatePass, true);
  assert.deepEqual(r.noncriticalFailures, ['I2']);
});
test('empty, duplicate or invalid input is not a clean gate', () => {
  assert.equal(gate([]).criticalGatePass, false);
  assert.equal(gate([]).passRate, null);
  assert.throws(() => gate([...rows, rows[0]]));
  assert.throws(() => gate([{ ...rows[0], status: 'unknown' }]));
});
