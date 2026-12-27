import { test, expect } from '@playwright/test';
test('distinguish transport failure from HTTP failure', async ({ page }) => {
  await page.route('http://demo.test/', (r) =>
    r.fulfill({
      contentType: 'text/html',
      body: '<button>Load</button><output role="status"></output><script>document.querySelector("button").onclick=async()=>{try{const r=await fetch("/api");document.querySelector("output").textContent="HTTP "+r.status}catch{document.querySelector("output").textContent="Network unavailable"}}</script>',
    }),
  );
  let offline = true;
  await page.route('http://demo.test/api', (r) =>
    offline ? r.abort('failed') : r.fulfill({ status: 503, body: 'Unavailable' }),
  );
  await page.goto('http://demo.test/');
  const failed = page.waitForEvent('requestfailed', { predicate: (r) => r.url().endsWith('/api') });
  await page.getByRole('button').click();
  expect((await failed).failure()).not.toBeNull();
  await expect(page.getByRole('status')).toHaveText('Network unavailable');
  offline = false;
  const response = page.waitForResponse((r) => r.url().endsWith('/api'));
  await page.getByRole('button').click();
  expect((await response).status()).toBe(503);
  await expect(page.getByRole('status')).toHaveText('HTTP 503');
});
