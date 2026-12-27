import { test, expect } from '@playwright/test';
test('report a deterministic result', async ({ page }) => {
  await page.setContent('<h1>Report demo</h1>');
  await expect(page.getByRole('heading')).toHaveText('Report demo');
});
