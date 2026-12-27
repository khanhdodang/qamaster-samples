import test from 'node:test';
import assert from 'node:assert/strict';
import { startup } from './model.mjs';
test('cold launch and elapsed', () =>
  assert.deepEqual(
    startup({ processAlive: false, screenAlive: false, startMs: 120, readyMs: 820 }),
    { type: 'cold', elapsedMs: 700 },
  ));
test('equal durations do not imply equal lifecycle', () => {
  const trace = { startMs: 0, readyMs: 500, screenAlive: false };
  assert.equal(startup({ ...trace, processAlive: true }).type, 'warm');
  assert.equal(startup({ ...trace, processAlive: false }).type, 'cold');
});
test('existing screen is hot', () =>
  assert.deepEqual(startup({ processAlive: true, screenAlive: true, startMs: 50, readyMs: 50 }), {
    type: 'hot',
    elapsedMs: 0,
  }));
test('invalid timestamps and impossible flag combination reject', () => {
  assert.throws(() => startup({ processAlive: true, screenAlive: false, startMs: 2, readyMs: 1 }));
  assert.throws(() => startup({ processAlive: false, screenAlive: true, startMs: 0, readyMs: 1 }));
});
