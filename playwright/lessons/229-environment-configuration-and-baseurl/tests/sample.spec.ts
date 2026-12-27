import { test } from '../server';
import { expect } from '@playwright/test';
function localBase(value: string) {
  const u = new URL(value);
  if (
    u.protocol !== 'http:' ||
    u.hostname !== '127.0.0.1' ||
    u.username ||
    u.password ||
    u.pathname !== '/' ||
    u.search ||
    u.hash
  )
    throw Error('Local fixture required');
  return u.origin;
}
test('validated baseURL', async ({ url, playwright }) => {
  expect(() => localBase('https://example.com')).toThrow();
  const context = await playwright.request.newContext({ baseURL: localBase(url) });
  try {
    expect(await (await context.get('/health')).json()).toEqual({ status: 'ready' });
  } finally {
    await context.dispose();
  }
});
