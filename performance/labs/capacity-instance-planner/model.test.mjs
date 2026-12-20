import test from 'node:test';
import assert from 'node:assert/strict';
import { instancesNeeded } from './model.mjs';
test('600 RPS peak with 285 RPS per instance and 25 percent headroom needs 3 instances', () => {
  assert.equal(instancesNeeded({ peakRps: 600, perInstanceRps: 285, headroom: 0.25 }), 3);
});
test('a zero peak needs no instances', () => {
  assert.equal(instancesNeeded({ peakRps: 0, perInstanceRps: 100, headroom: 0 }), 0);
});
test('a non-positive per-instance capacity is rejected', () => {
  assert.throws(() => instancesNeeded({ peakRps: 10, perInstanceRps: 0, headroom: 0 }));
  assert.throws(() => instancesNeeded({ peakRps: 10, perInstanceRps: 5, headroom: 1 }));
});
