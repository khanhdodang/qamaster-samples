import test from 'node:test';
import assert from 'node:assert/strict';
import {
  riskScore,
  schedule,
  budget,
  gate,
  median,
  frameBudget,
  evaluateLocator,
} from './models.mjs';
test('761: checkout risk outranks Help typo; reject invalid inputs', () => {
  assert.equal(riskScore(5, 4), 20);
  assert.equal(riskScore(1, 2), 2);
  assert.throws(() => riskScore(6, 1), RangeError);
});
test('764: eight equal tests balance two workers; no lost tests', () => {
  const tasks = Array.from({ length: 8 }, (_, i) => ({ id: i, seconds: 60 }));
  const run = schedule(tasks, 2);
  assert.equal(run.seconds, 240);
  assert.deepEqual(
    run.lanes.flatMap((l) => l.tests).sort((a, b) => a - b),
    tasks.map((t) => t.id),
  );
  assert.equal(schedule(tasks, 1).seconds, 480);
  assert.throws(() => schedule(tasks, 0), RangeError);
});
test('766: hypothetical cost including retries; no provider access', () => {
  assert.deepEqual(budget(8, 10, 0.2), { minutes: 80, cost: 16 });
  assert.deepEqual(budget(8, 10, 0.2, 2), { minutes: 100, cost: 20 });
  assert.throws(() => budget(-1, 10, 0.2), RangeError);
});
test('769: verify exactly one locator match, reject missing/ambiguous', () => {
  assert.equal(evaluateLocator([]), 'missing');
  assert.equal(evaluateLocator(['home-title']), 'unique');
  assert.equal(evaluateLocator(['home-title', 'home-title']), 'ambiguous');
});
test('782: required skipped or critical failed blocks release', () => {
  const checkout = { id: 'checkout', critical: true, required: true, status: 'failed' };
  const ios = { id: 'ios', required: true, status: 'skipped' };
  assert.deepEqual(gate([checkout, ios]), { decision: 'hold', reasons: ['checkout', 'ios'] });
  assert.equal(
    gate([
      { ...checkout, status: 'passed' },
      { ...ios, status: 'passed' },
    ]).decision,
    'proceed',
  );
  assert.throws(() => gate([]));
});
test('783: cold/warm median, even samples, no mutation or empty samples', () => {
  const cold = [1700, 1200, 1300];
  assert.equal(median(cold), 1300);
  assert.deepEqual(cold, [1700, 1200, 1300]);
  assert.equal(median([400, 500, 600]), 500);
  assert.equal(median([100, 200]), 150);
  assert.throws(() => median([]), RangeError);
});
test('784: two of five exceed 60Hz budget; rate matters', () => {
  const frames = [10, 12, 17, 25, 8];
  assert.equal(frameBudget(frames, 60).over, 2);
  assert.equal(frameBudget(frames, 60).ratio, 0.4);
  assert.equal(frameBudget(frames, 120).over, 4);
  assert.throws(() => frameBudget(frames, 0), RangeError);
});
