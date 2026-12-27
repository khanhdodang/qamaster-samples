import test from 'node:test';
import assert from 'node:assert/strict';
import { createCheckout } from './888.ts';
const now = () => '2026-01-01T00:00:00Z';

test('valid boundaries use exact integer cents', () => {
  for (const [quantity, cents] of [
    [1, 199],
    [2, 398],
    [99, 19701],
  ]) {
    const service = createCheckout({ authorize: (n) => n === cents, now });
    assert.deepEqual(service.submit({ quantity, key: 'one' }), {
      status: 201,
      order: { id: 'ORDER-1', quantity, cents, createdAt: now() },
    });
    assert.equal(service.orderCount(), 1);
  }
});
test('runtime input rejects out of range and wrong type before payment', () => {
  let calls = 0;
  const service = createCheckout({
    authorize: () => {
      calls++;
      return true;
    },
    now,
  });
  for (const quantity of [0, 100, 1.5, NaN, Infinity, '2', true, null]) {
    assert.deepEqual(service.submit({ quantity, key: 'one' }), {
      status: 422,
      error: 'INVALID_INPUT',
    });
  }
  for (const key of ['', ' ', null, 7])
    assert.equal(service.submit({ quantity: 1, key }).status, 422);
  assert.equal(calls, 0);
  assert.equal(service.orderCount(), 0);
});
test('decline creates no order; an explicit later retry may succeed', () => {
  let calls = 0;
  const service = createCheckout({ authorize: () => ++calls === 2, now });
  assert.deepEqual(service.submit({ quantity: 2, key: 'one' }), { status: 402, error: 'DECLINED' });
  assert.equal(service.orderCount(), 0);
  assert.equal(service.submit({ quantity: 2, key: 'one' }).status, 201);
  assert.equal(service.orderCount(), 1);
  assert.equal(calls, 2);
});
test('same successful key returns the original order, no repeated authorization', () => {
  let calls = 0;
  const service = createCheckout({
    authorize: () => {
      calls++;
      return true;
    },
    now,
  });
  const first = service.submit({ quantity: 2, key: 'one' });
  assert.equal(first.status, 201);
  if (first.status !== 201) throw Error('creation failed');
  assert.deepEqual(service.submit({ quantity: 2, key: 'one' }), {
    status: 200,
    order: first.order,
  });
  assert.equal(service.orderCount(), 1);
  assert.equal(calls, 1);
});
test('same key changed payload rejects before side effects', () => {
  let calls = 0;
  const service = createCheckout({
    authorize: () => {
      calls++;
      return true;
    },
    now,
  });
  service.submit({ quantity: 2, key: 'one' });
  assert.deepEqual(service.submit({ quantity: 3, key: 'one' }), {
    status: 409,
    error: 'KEY_CONFLICT',
  });
  assert.equal(service.orderCount(), 1);
  assert.equal(calls, 1);
});
test('independent fixture and injected clock prevent time/order leakage', () => {
  const a = createCheckout({ authorize: () => true, now });
  const b = createCheckout({ authorize: () => true, now: () => '2026-01-02T00:00:00Z' });
  const first = a.submit({ quantity: 1, key: 'one' });
  assert.equal(first.status, 201);
  const second = b.submit({ quantity: 1, key: 'one' });
  assert.equal(second.status, 201);
  if (first.status !== 201 || second.status !== 201) throw Error('creation failed');
  assert.equal(first.order.createdAt, now());
  assert.equal(second.order.createdAt, '2026-01-02T00:00:00Z');
  assert.equal(a.orderCount(), 1);
  assert.equal(b.orderCount(), 1);
});
test('different keys create distinct orders; returned order cannot be mutated', () => {
  const service = createCheckout({ authorize: () => true, now });
  const first = service.submit({ quantity: 1, key: 'one' });
  const second = service.submit({ quantity: 2, key: 'two' });
  if (first.status !== 201 || second.status !== 201) throw Error('creation failed');
  assert.notEqual(first.order.id, second.order.id);
  assert.equal(service.orderCount(), 2);
  assert.ok(Object.isFrozen(first.order));
});
