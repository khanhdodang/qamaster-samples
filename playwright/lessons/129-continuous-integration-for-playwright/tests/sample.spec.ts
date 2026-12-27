import { test, expect } from '@playwright/test';
test('CI smoke uses a deterministic local page', async ({ page }) => {
  await page.setContent('<main><h1>Ready</h1></main>');
  await expect(page.getByRole('heading')).toHaveText('Ready');
});
