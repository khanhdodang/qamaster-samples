import { test, expect, type BrowserContext } from '@playwright/test';

// The reserved synthetic origin is intercepted in each context, including all
// unexpected requests. No external server or credentials are needed.
const origin = 'http://demo.test';
async function installFixture(context: BrowserContext) {
  await context.route('**/*', (route) => {
    if (
      !route
        .request()
        .url()
        .startsWith(origin + '/')
    )
      return route.abort();
    return route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><html lang="en"><head><title>Context demo</title></head><body><h1>Context demo</h1></body></html>',
    });
  });
}

test('context boundaries isolate state; pages in one context share state and close together', async ({
  browser,
}) => {
  const first = await browser.newContext();
  try {
    await installFixture(first);
    const other = await browser.newContext();
    try {
      await installFixture(other);
      const original = await first.newPage();
      await original.goto(origin + '/');
      await original.evaluate(() => localStorage.setItem('demo-user', 'alpha'));
      await first.addCookies([{ name: 'demo-session', value: 'alpha', url: origin }]);

      const peer = await first.newPage();
      await peer.goto(origin + '/');
      expect(await peer.evaluate(() => localStorage.getItem('demo-user'))).toBe('alpha');
      expect(
        (await first.cookies(origin)).find((cookie) => cookie.name === 'demo-session')?.value,
      ).toBe('alpha');

      const isolated = await other.newPage();
      await isolated.goto(origin + '/');
      expect(await isolated.evaluate(() => localStorage.getItem('demo-user'))).toBeNull();
      expect((await other.cookies(origin)).some((cookie) => cookie.name === 'demo-session')).toBe(
        false,
      );
      await isolated.evaluate(() => localStorage.setItem('demo-user', 'beta'));
      await other.addCookies([{ name: 'demo-session', value: 'beta', url: origin }]);
      expect(await isolated.evaluate(() => localStorage.getItem('demo-user'))).toBe('beta');
      expect(await peer.evaluate(() => localStorage.getItem('demo-user'))).toBe('alpha');
      expect(
        (await first.cookies(origin)).find((cookie) => cookie.name === 'demo-session')?.value,
      ).toBe('alpha');

      // Closing one page does not end its context or the other context.
      await original.close();
      expect(original.isClosed()).toBe(true);
      await expect(peer.getByRole('heading', { name: 'Context demo' })).toBeVisible();
      expect(await peer.evaluate(() => localStorage.getItem('demo-user'))).toBe('alpha');

      // Closing the context closes its surviving page, not the independent context.
      await first.close();
      expect(peer.isClosed()).toBe(true);
      expect(isolated.isClosed()).toBe(false);
      await expect(isolated.getByRole('heading', { name: 'Context demo' })).toBeVisible();
    } finally {
      await other.close();
    }
  } finally {
    await first.close();
  }
});
