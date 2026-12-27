import { test } from '../server';
import { expect } from '@playwright/test';
test('Response status header and body contracts', async ({ request, url }) => {
  const r = await request.get(url + '/products/1');
  expect(r.status()).toBe(200);
  expect(r.headers()['content-type']).toContain('application/json');
  expect(r.headers()['cache-control']).toBe('no-store');
  expect(await r.json()).toEqual({ id: '1', name: 'Apple', price: 10 });
});
