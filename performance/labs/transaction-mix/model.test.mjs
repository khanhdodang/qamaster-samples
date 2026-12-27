import test from 'node:test';
import assert from 'node:assert/strict';
import { allocate } from './model.mjs';
test('Transaction mix', () => {
  assert.deepEqual(allocate(1000, [40, 25, 15, 10, 7, 3]), [400, 250, 150, 100, 70, 30]);
  assert.equal(
    allocate(17, [40, 25, 15, 10, 7, 3]).reduce((a, b) => a + b, 0),
    17,
  );
  assert.throws(() => allocate(10, [50, 40]));
});
