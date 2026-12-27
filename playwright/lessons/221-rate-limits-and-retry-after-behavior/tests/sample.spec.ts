import { test } from '../server';
import { expect } from '@playwright/test';
test('Rate limits and retry-after behavior', async ({ request, url }) => {
  const first = await request.get(url + '/limited');
  expect(first.status()).toBe(429);
  const seconds = Number(first.headers()['retry-after']);
  expect(seconds).toBe(0);
  await new Promise((r) => setTimeout(r, seconds * 1000));
  expect((await request.get(url + '/limited')).status()).toBe(200);
});
