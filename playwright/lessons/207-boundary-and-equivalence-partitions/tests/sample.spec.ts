import { test } from '../server';
import { expect } from '@playwright/test';
test('Boundary and equivalence partitions', async ({ request, url }) => {
  for (const [price, status] of [
    [-0.01, 400],
    [0, 201],
    [0.01, 201],
    [999999, 201],
    [1000000, 400],
  ] as const) {
    const r = await request.post(url + '/products', {
      data: { id: 'b' + String(price), name: 'Boundary', price },
    });
    expect(r.status()).toBe(status);
  }
});
