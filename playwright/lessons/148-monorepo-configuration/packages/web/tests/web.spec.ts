import { test, expect } from '@playwright/test';
test('web package', async ({ page }) => {
  await page.setContent('<h1>Web</h1>');
  await expect(page.getByRole('heading')).toHaveText('Web');
});
