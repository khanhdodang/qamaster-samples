import { test, expect } from '@playwright/test';
test('capture popup before click and return to opener', async ({ page, context }) => {
  await context.route('http://demo.test/**', (r) =>
    r.fulfill({
      contentType: 'text/html',
      body: r.request().url().endsWith('/details')
        ? '<h1>Details</h1>'
        : '<h1>Home</h1><a href="/details" target="_blank">Open details</a>',
    }),
  );
  await page.goto('http://demo.test/');
  const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]);
  try {
    await expect(popup.getByRole('heading')).toHaveText('Details');
  } finally {
    await popup.close();
  }
  await expect(page.getByRole('heading')).toHaveText('Home');
});
