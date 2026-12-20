import test from 'node:test';
import assert from 'node:assert/strict';
import { mm1 } from './model.mjs';
test('at 80 percent utilisation the wait is 0.4 s in queue and 0.5 s in system', () => {
  const r = mm1({ arrival: 8, service: 10 });
  assert.equal(r.utilisation, 0.8);
  assert.ok(Math.abs(r.waitInQueue - 0.4) < 1e-12);
  assert.ok(Math.abs(r.timeInSystem - 0.5) < 1e-12);
});
test('the wait grows faster than utilisation near saturation', () => {
  const at50 = mm1({ arrival: 5, service: 10 }).timeInSystem;
  const at90 = mm1({ arrival: 9, service: 10 }).timeInSystem;
  assert.ok(at90 / at50 > 1.8 * 1.8);
});
test('a system at or above full utilisation is rejected', () => {
  assert.throws(() => mm1({ arrival: 10, service: 10 }), /unstable/);
});
