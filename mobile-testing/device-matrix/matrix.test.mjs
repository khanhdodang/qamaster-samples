import test from 'node:test';
import assert from 'node:assert/strict';
import { selectDevices } from './matrix.mjs';
const devices = [
  { id: 'a-old', platform: 'android', risk: 9 },
  { id: 'a-new', platform: 'android', risk: 8 },
  { id: 'i-new', platform: 'ios', risk: 6 },
];
test('two slots cover both platforms', () =>
  assert.deepEqual(selectDevices(devices, 2), {
    selected: ['a-old', 'i-new'],
    uncoveredPlatforms: [],
  }));
test('one slot reports uncovered platform', () =>
  assert.deepEqual(selectDevices(devices, 1), {
    selected: ['a-old'],
    uncoveredPlatforms: ['ios'],
  }));
test('zero slots and missing platform remain visible', () => {
  assert.deepEqual(selectDevices(devices, 0).uncoveredPlatforms, ['android', 'ios']);
  assert.deepEqual(selectDevices(devices.slice(0, 2), 3).uncoveredPlatforms, ['ios']);
});
test('invalid budget and duplicate IDs rejected', () => {
  assert.throws(() => selectDevices(devices, -1));
  assert.throws(() => selectDevices([...devices, devices[0]], 2));
});
test('extra capacity follows risk without mutating input', () => {
  const before = JSON.stringify(devices);
  assert.deepEqual(selectDevices(devices, 3).selected, ['a-old', 'i-new', 'a-new']);
  assert.equal(JSON.stringify(devices), before);
});
