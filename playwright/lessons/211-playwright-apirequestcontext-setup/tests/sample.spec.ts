import { test } from '../server';
import { expect } from '@playwright/test';

test('Playwright APIRequestContext setup', async ({ playwright, apiBase }) => {
  const context = await playwright.request.newContext({
    baseURL: apiBase,
    extraHTTPHeaders: { Accept: 'application/json' },
  });
  try {
    const r = await context.get('/products');
    expect(r.status()).toBe(200);
    expect(await r.json()).toEqual([{ id: '1', name: 'Apple' }]);
  } finally {
    await context.dispose();
  }
});
