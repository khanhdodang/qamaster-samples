import test from 'node:test';
import assert from 'node:assert/strict';
import { ramp } from './model.mjs';
test('Ramp-up calculator', () => {
  assert.equal(ramp(0, 120, 60), 2);
  assert.equal(ramp(120, 0, 60), -2);
  assert.equal(ramp(10, 10, 5), 0);
  assert.throws(() => ramp(0, 10, 0));
});
