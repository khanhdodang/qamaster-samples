import { test } from '../server';
import { expect } from '@playwright/test';
test('Uploads and multipart requests', async ({ request, url }) => {
  const r = await request.post(url + '/upload', {
    multipart: {
      file: { name: 'demo.txt', mimeType: 'text/plain', buffer: Buffer.from('synthetic upload') },
    },
  });
  expect(r.status()).toBe(201);
  expect(await r.json()).toEqual({
    name: 'demo.txt',
    type: 'text/plain',
    content: 'synthetic upload',
  });
  expect((await request.post(url + '/upload', { data: { file: 'not multipart' } })).status()).toBe(
    415,
  );
});
