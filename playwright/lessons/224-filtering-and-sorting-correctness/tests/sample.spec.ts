import { test } from '../server';
import { expect } from '@playwright/test';
test('Filtering and sorting correctness', async ({ request, url }) => {
  const r = await request.get(url + '/products', { params: { min: 20, sort: 'price' } });
  expect(r.status()).toBe(200);
  expect(await r.json()).toEqual({
    items: [
      { id: '1', price: 20 },
      { id: '3', price: 20 },
    ],
    next: null,
  });
  const a = await (await request.get(url + '/products', { params: { sort: 'price' } })).json();
  expect(a.items.map((r: { id: string }) => r.id)).toEqual(['2', '1']);
});
