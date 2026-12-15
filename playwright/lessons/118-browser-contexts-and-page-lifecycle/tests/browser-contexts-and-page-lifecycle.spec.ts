import { test, expect } from '@playwright/test';

// Lesson 118 snippet, served from a data: URL so the test needs no network.
const body =
  '<main><h1>Order review</h1><button>Confirm order</button><p role="status">Awaiting confirmation</p></main>';
const html = `<!doctype html><html lang="en"><head><title>Order review</title></head><body>${body}</body></html>`;

test('Browser contexts and page lifecycle', async ({ page }) => {
  await page.goto(`data:text/html,${encodeURIComponent(html)}`);
  await page.getByRole('button', { name: 'Confirm order' }).click();
  await expect(page.getByRole('heading', { name: 'Order review' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('Awaiting confirmation');
});
