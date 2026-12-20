import test from 'node:test';
import assert from 'node:assert/strict';
import { burnRate, hoursToExhaust, shouldAlert } from './model.mjs';
test('a 0.2 percent error rate against a 99.9 percent SLO burns the budget at 2x', () => {
  const b = burnRate({ errorRate: 0.002, sloTarget: 0.999 });
  assert.ok(Math.abs(b - 2) < 1e-9);
});
test('at 2x a 30-day window (720 h) is exhausted in 360 h', () => {
  assert.equal(hoursToExhaust({ burn: 2, windowHours: 720 }), 360);
  assert.equal(hoursToExhaust({ burn: 0, windowHours: 720 }), Infinity);
});
test('the alert threshold is inclusive and bad inputs are rejected', () => {
  assert.equal(shouldAlert(2), true);
  assert.equal(shouldAlert(1.9), false);
  assert.throws(() => burnRate({ errorRate: 0.1, sloTarget: 1 }));
});
