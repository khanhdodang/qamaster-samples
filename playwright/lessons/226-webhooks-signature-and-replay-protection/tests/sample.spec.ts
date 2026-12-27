import { test } from '../server';
import { expect } from '@playwright/test';
import { createHmac } from 'node:crypto';
test('Webhooks signature and replay protection', async ({ request, url }) => {
  const data = JSON.stringify({ id: 'event-1' });
  const sig = createHmac('sha256', 'synthetic-secret').update(data).digest('hex');
  const headers = { 'x-signature': sig, 'content-type': 'application/json' };
  expect(
    (
      await request.post(url + '/webhook', {
        data,
        headers: { ...headers, 'x-signature': '0'.repeat(64) },
      })
    ).status(),
  ).toBe(401);
  expect((await request.post(url + '/webhook', { data, headers })).status()).toBe(202);
  expect((await request.post(url + '/webhook', { data, headers })).status()).toBe(409);
});
