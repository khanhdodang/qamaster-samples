import { test } from '../server';
import { expect } from '@playwright/test';
test('GET tests: filtering pagination and sorting', async ({ request, url }) => {
  const r = await request.get(url + '/products', {
    params: { sort: 'price-desc', limit: 1, offset: 0 },
  });
  expect(r.status()).toBe(200);
  expect(await r.json()).toEqual({ total: 2, items: [{ id: '2', name: 'Banana', price: 20 }] });
  const f = await request.get(url + '/products', { params: { q: 'apple' } });
  expect((await f.json()).items).toEqual([{ id: '1', name: 'Apple', price: 10 }]);
});
