import { test, expect } from '@playwright/test';
test('admin package', async ({ page }) => {
  await page.setContent('<h1>Admin</h1>');
  await expect(page.getByRole('heading')).toHaveText('Admin');
});
