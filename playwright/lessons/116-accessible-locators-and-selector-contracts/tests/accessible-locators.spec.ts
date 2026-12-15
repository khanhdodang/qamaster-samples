import { test, expect } from '@playwright/test';

// A self-contained page served as a data: URL, so the test needs no network.
const html = `<!doctype html>
<html lang="en">
  <head><title>QA Masterclass Sample</title></head>
  <body>
    <main>
      <h1>Accessible locators</h1>
      <button type="button">Save</button>
    </main>
  </body>
</html>`;

test('page title and role-based locators', async ({ page }) => {
  await page.goto(`data:text/html,${encodeURIComponent(html)}`);
  await expect(page).toHaveTitle('QA Masterclass Sample');
  await expect(page.getByRole('heading', { name: 'Accessible locators' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save' })).toBeEnabled();
});
