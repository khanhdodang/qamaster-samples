import test from 'node:test';
import assert from 'node:assert/strict';
import { migrate } from './model.mjs';
const old = { version: 1, cart: [{ id: 'B1', qty: 2 }], language: 'vi' };
test('upgrade retains draft and locale', () =>
  assert.deepEqual(migrate(old), { ...old, version: 2, currency: 'VND' }));
test('source remains unchanged and migrated rows are independent', () => {
  const copy = structuredClone(old);
  const next = migrate(old);
  next.cart[0].qty = 3;
  assert.deepEqual(old, copy);
});
test('upgrade is idempotent and English defaults USD', () => {
  const next = migrate({ ...old, language: 'en' });
  assert.equal(next.currency, 'USD');
  assert.deepEqual(migrate(next), next);
});
test('bad schema and invalid quantity reject before commit', () => {
  assert.throws(() => migrate({ ...old, version: 3 }));
  assert.throws(() => migrate({ ...old, cart: [{ id: 'B1', qty: 0 }] }));
  assert.throws(() => migrate({ ...old, cart: [old.cart[0], old.cart[0]] }));
  assert.equal(old.cart[0].qty, 2);
});
