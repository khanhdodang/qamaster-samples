import assert from 'node:assert/strict';

// Fictional checkout contract; integer minor units, no live service.
type Order = Readonly<{ id: string; quantity: number; cents: number; createdAt: string }>;
type Outcome =
  | { status: 201 | 200; order: Order }
  | { status: 402 | 409 | 422; error: 'DECLINED' | 'KEY_CONFLICT' | 'INVALID_INPUT' };
type CheckoutInput = { quantity: unknown; key: unknown };
type Dependencies = { authorize: (cents: number) => boolean; now: () => string };

export function createCheckout({ authorize, now }: Dependencies) {
  const byKey = new Map<string, Order>();
  return {
    orderCount: () => byKey.size,
    submit({ quantity, key }: CheckoutInput): Outcome {
      if (
        typeof quantity !== 'number' ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99 ||
        typeof key !== 'string' ||
        !key.trim()
      )
        return { status: 422, error: 'INVALID_INPUT' };
      const previous = byKey.get(key);
      if (previous)
        return previous.quantity === quantity
          ? { status: 200, order: previous }
          : { status: 409, error: 'KEY_CONFLICT' };
      const cents = quantity * 199;
      if (!authorize(cents)) return { status: 402, error: 'DECLINED' };
      const order = Object.freeze({
        id: 'ORDER-' + (byKey.size + 1),
        quantity,
        cents,
        createdAt: now(),
      });
      byKey.set(key, order);
      return { status: 201, order };
    },
  };
}

if (import.meta.main) {
  const fixture = createCheckout({ authorize: () => true, now: () => '2026-01-01T00:00:00Z' });
  const result = fixture.submit({ quantity: 2, key: 'cart-1' });
  assert.deepEqual(result, {
    status: 201,
    order: { id: 'ORDER-1', quantity: 2, cents: 398, createdAt: '2026-01-01T00:00:00Z' },
  });
  if (result.status !== 201) throw new Error('Expected order creation');
  assert.deepEqual(fixture.submit({ quantity: 2, key: 'cart-1' }), {
    status: 200,
    order: result.order,
  });
  assert.equal(fixture.orderCount(), 1);
  for (const quantity of [0, 100, 1.5, '2']) {
    assert.deepEqual(fixture.submit({ quantity, key: 'invalid' }), {
      status: 422,
      error: 'INVALID_INPUT',
    });
  }
  console.log('PASS 888');
}
