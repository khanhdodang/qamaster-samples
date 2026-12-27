import { test } from '../server';
import { expect } from '@playwright/test';
test('PUT replacement semantics', async ({ request, url }) => {
  const data = { name: 'Green apple', price: 12 };
  const r = await request.put(url + '/products/1', { data });
  expect(r.status()).toBe(200);
  expect(await r.json()).toEqual({ id: '1', ...data });
  expect((await request.put(url + '/products/1', { data: { name: 'Incomplete' } })).status()).toBe(
    400,
  );
  expect(
    (await (await request.get(url + '/products', { params: { q: 'Green apple' } })).json()).items,
  ).toEqual([{ id: '1', ...data }]);
});
