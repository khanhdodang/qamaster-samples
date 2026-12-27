import { test } from '../server';
import { expect } from '@playwright/test';
test('DELETE idempotency and retention', async ({ request, url }) => {
  for (let i = 0; i < 2; i++) {
    const r = await request.delete(url + '/products/1');
    expect(r.status()).toBe(204);
    expect(await r.text()).toBe('');
  }
  expect((await request.get(url + '/products/1')).status()).toBe(404);
});
