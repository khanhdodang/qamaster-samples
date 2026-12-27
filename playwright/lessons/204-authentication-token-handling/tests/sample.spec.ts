import { test } from '../server';
import { expect } from '@playwright/test';
test('Authentication token handling', async ({ request, url }) => {
  expect((await request.get(url + '/private')).status()).toBe(401);
  expect(
    (
      await request.get(url + '/private', { headers: { Authorization: 'Bearer demo-invalid' } })
    ).status(),
  ).toBe(401);
  const r = await request.get(url + '/private', {
    headers: { Authorization: 'Bearer demo-owner' },
  });
  expect(r.status()).toBe(200);
  expect(await r.json()).toEqual({ id: '1' });
});
