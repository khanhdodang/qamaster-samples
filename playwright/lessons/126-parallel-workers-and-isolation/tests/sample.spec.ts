import { test, expect } from '@playwright/test';
test.describe.configure({ mode: 'parallel' });
for (const name of ['alpha', 'beta'])
  test(name, async ({ page }) => {
    await page.setContent('<input aria-label="Name">');
    await expect(page.getByLabel('Name')).toHaveValue('');
    await page.getByLabel('Name').fill(name);
    await expect(page.getByLabel('Name')).toHaveValue(name);
  });
