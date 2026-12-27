import test from 'node:test';
import assert from 'node:assert/strict';
import { inFlight } from './model.mjs';
test("Little's Law", () => {
  assert.equal(inFlight(250, 0.4), 100);
  assert.equal(inFlight(0, 1), 0);
  assert.throws(() => inFlight(-1, 2));
});
