import { test } from '../server';
import { expect } from '@playwright/test';
test('Authorization roles and object ownership', async ({ request, url }) => {
  expect((await request.get(url + '/owned/1')).status()).toBe(401);
  const other = await request.get(url + '/owned/1', {
    headers: { Authorization: 'Bearer demo-other' },
  });
  expect(other.status()).toBe(403);
  expect(await other.json()).toEqual({ error: 'forbidden' });
  const owner = await request.get(url + '/owned/1', {
    headers: { Authorization: 'Bearer demo-owner' },
  });
  expect(owner.status()).toBe(200);
  expect(await owner.json()).toEqual({ id: '1' });
});
