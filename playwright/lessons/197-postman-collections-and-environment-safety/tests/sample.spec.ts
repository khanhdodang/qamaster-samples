import { test } from '../server';
import { expect } from '@playwright/test';
test('Postman collections and environment safety', async ({ request, url }) => {
  const target = new URL(url);
  expect(target.hostname).toBe('127.0.0.1');
  const r = await request.get(target.origin + '/products');
  expect(r.status()).toBe(200);
  expect((await r.json()).total).toBe(2);
});
