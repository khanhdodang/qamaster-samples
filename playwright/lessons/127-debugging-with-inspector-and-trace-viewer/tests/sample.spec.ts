import { test, expect } from '@playwright/test';
test('inspect a local interaction', async ({ page }) => {
  await page.setContent('<button onclick="this.textContent=\'Done\'">Start</button>');
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.getByRole('button')).toHaveText('Done');
});
