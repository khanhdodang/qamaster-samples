import test from 'node:test';
import assert from 'node:assert/strict';
import { volume } from './model.mjs';
test('Test data volume estimation', () => {
  assert.deepEqual(volume(20, 600, 500), { records: 12000, bytes: 6000000 });
  assert.deepEqual(volume(0, 60, 500), { records: 0, bytes: 0 });
  assert.throws(() => volume(Number.MAX_SAFE_INTEGER, 2, 1));
});
