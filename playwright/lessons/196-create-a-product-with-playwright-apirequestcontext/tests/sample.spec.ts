import { test } from '../server';
import { expect } from '@playwright/test';
test('Create a product with Playwright APIRequestContext', async ({ request, url }) => {
  const r = await request.post(url + '/products', { data: { id: '3', name: 'Pear', price: 15 } });
  expect(r.status()).toBe(201);
  expect(await r.json()).toEqual({ id: '3', name: 'Pear', price: 15 });
});
