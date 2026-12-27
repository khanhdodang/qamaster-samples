import test from 'node:test';
import assert from 'node:assert/strict';
import { poolSize, utilisation } from './model.mjs';
test('100 requests per second holding a connection 0.2 s needs 20 busy connections', () => {
  assert.deepEqual(poolSize({ arrival: 100, holdSeconds: 0.2, headroom: 0 }), {
    busy: 20,
    size: 20,
  });
});
test('25 percent headroom rounds the pool up to 27', () => {
  assert.equal(poolSize({ arrival: 100, holdSeconds: 0.2, headroom: 0.25 }).size, 27);
});
test('utilisation and invalid headroom are checked', () => {
  assert.equal(utilisation(20, 27), 20 / 27);
  assert.throws(() => poolSize({ arrival: 1, holdSeconds: 1, headroom: 1 }));
  assert.throws(() => utilisation(1, 0));
});
