import test from 'node:test';
import assert from 'node:assert/strict';
import { dbCallsOnExpiry, amplification } from './model.mjs';
test('300 concurrent misses without coalescing hit the database 300 times', () => {
  assert.equal(dbCallsOnExpiry({ concurrent: 300, coalesce: false }), 300);
});
test('single-flight coalescing sends one database call for the same key', () => {
  assert.equal(dbCallsOnExpiry({ concurrent: 300, coalesce: true }), 1);
  assert.equal(amplification(300, true), 1 / 300);
});
test('no misses means no database calls, and bad input is rejected', () => {
  assert.equal(dbCallsOnExpiry({ concurrent: 0, coalesce: false }), 0);
  assert.throws(() => dbCallsOnExpiry({ concurrent: -1, coalesce: true }));
});
