import test from 'node:test';
import assert from 'node:assert/strict';
import { median, primaryShare, releaseDecision } from './workbook.mjs';
test('primary Android and iOS rows represent 75 percent of fictional usage', () =>
  assert.equal(
    primaryShare([
      { id: 'A1', share: 45, primary: true },
      { id: 'A2', share: 15 },
      { id: 'I1', share: 30, primary: true },
      { id: 'I2', share: 10 },
    ]),
    75,
  ));
test('measurements use a numerical median and do not mutate original data', () => {
  const a = [2400, 1200, 1600, 1450, 1900];
  assert.equal(median(a), 1600);
  assert.equal(a[0], 2400);
  assert.equal(median([1, 3]), 2);
});
test('invalid evidence or measurements are rejected', () => {
  assert.throws(() => median([]));
  assert.throws(() => median([NaN]));
  assert.throws(() => primaryShare([{ id: 'A', share: 80 }]));
  assert.throws(() => releaseDecision([{ id: 'A', required: true, status: 'unknown' }]));
});
test('missing required native lane prevents release even with passing preflight', () => {
  const rows = [
    { id: 'config', required: true, status: 'pass' },
    { id: 'Android', required: true, status: 'pass' },
    { id: 'iOS', required: true, status: 'not-run' },
    { id: 'cloud', required: false, status: 'not-run' },
  ];
  assert.equal(releaseDecision(rows), 'hold');
  assert.equal(
    releaseDecision(rows.map((r) => (r.id === 'iOS' ? { ...r, status: 'pass' } : r))),
    'go',
  );
});
test('an optional cloud pass cannot substitute for failed required lane', () =>
  assert.equal(
    releaseDecision([
      { id: 'Android', required: true, status: 'fail' },
      { id: 'cloud', required: false, status: 'pass' },
    ]),
    'hold',
  ));
