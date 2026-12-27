import { test } from '../server';
import { expect } from '@playwright/test';
test('POST tests: creation and duplicate behavior', async ({ request, url }) => {
  const data = { id: '3', name: 'Pear', price: 15 };
  expect((await request.post(url + '/products', { data })).status()).toBe(201);
  const duplicate = await request.post(url + '/products', { data });
  expect(duplicate.status()).toBe(409);
  expect(await duplicate.json()).toEqual({ error: 'duplicate' });
  expect((await (await request.get(url + '/products')).json()).total).toBe(3);
});
