import { test } from '../server';
import { expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
test.describe.configure({ mode: 'parallel' });
for (let i = 0; i < 4; i++)
  test('isolated worker ' + i, async ({ request, url }) => {
    const id = randomUUID();
    expect(await (await request.get(url + '/records')).json()).toEqual([]);
    const data = { id, name: 'demo' };
    expect((await request.post(url + '/records', { data })).status()).toBe(201);
    expect((await request.post(url + '/records', { data })).status()).toBe(409);
    expect(await (await request.get(url + '/records')).json()).toEqual([data]);
  });
