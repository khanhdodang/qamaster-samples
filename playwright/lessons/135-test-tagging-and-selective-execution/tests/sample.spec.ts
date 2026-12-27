import { test, expect } from '@playwright/test';
test('home smoke', { tag: '@smoke' }, async ({ page }) => {
  await page.setContent('<h1>Home</h1>');
  await expect(page.getByRole('heading')).toHaveText('Home');
});
test('extended checkout', { tag: '@regression' }, async ({ page }) => {
  await page.setContent('<label>Quantity <input value="2"></label>');
  await expect(page.getByLabel('Quantity')).toHaveValue('2');
});
