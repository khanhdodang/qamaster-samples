import test from 'node:test';
import assert from 'node:assert/strict';
import { allocate, reuse } from './model.mjs';
test('recycle wraps to the first row after the file ends', () => {
  assert.equal(allocate(100, 300, 'recycle')[100], 0);
  assert.deepEqual(reuse(100, 300, 'recycle'), { reused: 200, stopped: 0 });
});
test('stop-on-EOF ends the extra users instead of repeating data', () => {
  assert.equal(allocate(100, 300, 'stop')[100], null);
  assert.deepEqual(reuse(100, 300, 'stop'), { reused: 0, stopped: 200 });
});
test('invalid inputs are rejected', () => {
  assert.throws(() => allocate(-1, 2, 'recycle'));
  assert.throws(() => allocate(2, 2, 'append'));
});
