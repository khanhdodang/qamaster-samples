import { test } from '../server';
import { expect } from '@playwright/test';

test('Test against a local deterministic service', async ({ request, url }) => {
  expect(await (await request.get(url + '/health')).json()).toEqual({ status: 'ready' });
  expect(await (await request.get(url + '/records')).json()).toEqual([]);
  expect(
    (await request.post(url + '/records', { data: { id: 'fixed', name: 'Demo' } })).status(),
  ).toBe(201);
  expect(await (await request.get(url + '/records')).json()).toEqual([
    { id: 'fixed', name: 'Demo' },
  ]);
});
