import { test, expect } from '@playwright/test';
test('restore synthetic session state in an isolated context', async ({ browser }) => {
  const origin = 'http://demo.test';
  const first = await browser.newContext();
  try {
    await first.route(origin + '/**', (r) =>
      r.fulfill({ contentType: 'text/html', body: '<main>Demo</main>' }),
    );
    const page = await first.newPage();
    await page.goto(origin);
    await page.evaluate(() => localStorage.setItem('demo-session', 'synthetic-user'));
    const state = await first.storageState();
    const second = await browser.newContext({ storageState: state });
    try {
      await second.route(origin + '/**', (r) =>
        r.fulfill({ contentType: 'text/html', body: '<main>Demo</main>' }),
      );
      const restored = await second.newPage();
      await restored.goto(origin);
      expect(await restored.evaluate(() => localStorage.getItem('demo-session'))).toBe(
        'synthetic-user',
      );
    } finally {
      await second.close();
    }
  } finally {
    await first.close();
  }
});
