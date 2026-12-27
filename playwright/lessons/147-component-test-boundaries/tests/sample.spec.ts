import { test, expect } from '@playwright/test';
import { renderCounter } from '../component';
test('isolated component behavior', async ({ page }) => {
  await page.setContent(renderCounter(2));
  await page.getByRole('button', { name: 'Increment' }).click();
  await expect(page.getByRole('status')).toHaveText('3');
});
