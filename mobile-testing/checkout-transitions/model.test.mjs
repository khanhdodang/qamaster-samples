import test from 'node:test';
import assert from 'node:assert/strict';
import { step } from './model.mjs';
const start = { screen: 'cart', qty: 1, orders: [], error: null };
const payment = () => step(step(start, { type: 'continue' }), { type: 'valid-address' });
test('valid address opens payment; invalid and empty cart stay', () => {
  assert.equal(payment().screen, 'payment');
  const empty = { ...start, qty: 0 };
  assert.equal(step(empty, { type: 'continue' }), empty);
  const addr = step(start, { type: 'continue' });
  assert.equal(step(addr, { type: 'invalid-address' }), addr);
});
test('declined payment leaves zero orders and recoverable screen', () => {
  const s = step(payment(), { type: 'declined' });
  assert.equal(s.screen, 'payment');
  assert.equal(s.error, 'declined');
  assert.deepEqual(s.orders, []);
});
test('approval creates exactly one order; repeat and back are ignored', () => {
  const s = step(payment(), { type: 'approved', order: 'O7' });
  assert.deepEqual(s.orders, ['O7']);
  assert.equal(s.screen, 'confirmed');
  assert.equal(step(s, { type: 'approved', order: 'O8' }), s);
  assert.equal(step(s, { type: 'back' }), s);
});
test('invalid state approval and normal back', () => {
  assert.equal(step(start, { type: 'approved', order: 'O7' }), start);
  assert.equal(step(payment(), { type: 'back' }).screen, 'address');
});
