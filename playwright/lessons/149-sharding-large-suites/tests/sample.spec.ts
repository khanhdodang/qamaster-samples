import { test, expect } from '@playwright/test';
for (const name of ['alpha', 'beta', 'gamma', 'delta'])
  test('isolated ' + name, async ({ page }) => {
    await page.setContent('<h1></h1>');
    await page.locator('h1').evaluate((el, value) => (el.textContent = value), name);
    await expect(page.getByRole('heading')).toHaveText(name);
  });
