import { test } from '../server';
import { expect } from '@playwright/test';
test('Idempotency keys and duplicate payments', async ({ request, url }) => {
  const headers = { 'Idempotency-Key': 'demo-key' };
  const a = await request.post(url + '/payments', { headers, data: { amount: 100 } });
  expect(a.status()).toBe(201);
  const b = await request.post(url + '/payments', { headers, data: { amount: 100 } });
  expect(b.status()).toBe(200);
  expect(await b.json()).toEqual(await a.json());
  expect((await request.post(url + '/payments', { headers, data: { amount: 200 } })).status()).toBe(
    409,
  );
  expect(await (await request.get(url + '/payments')).json()).toHaveLength(1);
});
