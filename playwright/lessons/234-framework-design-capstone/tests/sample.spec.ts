import { test } from '../server';
import { expect } from '@playwright/test';
import { RecordsClient } from '../src/client';
test('create and reject duplicate', async ({ request, url }) => {
  const client = new RecordsClient(request, url);
  const data = { id: 'demo', name: 'Example' };
  expect((await client.create(data)).status()).toBe(201);
  expect((await client.create(data)).status()).toBe(409);
  expect(await (await client.list()).json()).toEqual([data]);
});
