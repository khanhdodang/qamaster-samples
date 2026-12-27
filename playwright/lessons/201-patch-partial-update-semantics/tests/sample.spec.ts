import { test } from '../server';
import { expect } from '@playwright/test';
test('PATCH partial update semantics', async ({ request, url }) => {
  const r = await request.patch(url + '/products/1', { data: { price: 12 } });
  expect(r.status()).toBe(200);
  expect(await r.json()).toEqual({ id: '1', name: 'Apple', price: 12 });
  expect((await request.patch(url + '/products/1', { data: { id: '2' } })).status()).toBe(400);
  expect(await (await request.get(url + '/products/1')).json()).toEqual({
    id: '1',
    name: 'Apple',
    price: 12,
  });
});
