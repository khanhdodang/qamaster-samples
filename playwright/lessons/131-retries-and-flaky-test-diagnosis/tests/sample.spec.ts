import { test, expect } from '@playwright/test';
test('diagnose an intentionally flaky first attempt', async ({ page }, info) => {
  await page.setContent('<h1>Ready</h1>');
  await expect(page.getByRole('heading')).toHaveText(info.retry === 0 ? 'Not ready' : 'Ready');
});
