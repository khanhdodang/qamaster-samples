import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate } from './model.mjs';
const button = { role: 'button', name: 'Remove Book A', width: 48, height: 48, focusVisible: true };
test('boundary size with name and focus passes defined checks', () =>
  assert.deepEqual(evaluate(button), []));
test('unnamed undersized toggle with missing state fails independently', () =>
  assert.deepEqual(evaluate({ ...button, role: 'toggle', name: ' ', width: 40 }), [
    'name',
    'target-size',
    'state',
  ]));
test('state and focus require explicit evidence', () => {
  assert.deepEqual(evaluate({ ...button, role: 'toggle', stateText: 'On', focusVisible: false }), [
    'focus',
  ]);
  assert.deepEqual(evaluate({ ...button, role: 'toggle' }), ['state']);
});
test('invalid measured dimensions reject', () =>
  assert.throws(() => evaluate({ ...button, width: NaN })));
