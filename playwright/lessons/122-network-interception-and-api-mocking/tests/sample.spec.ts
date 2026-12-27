import { test, expect } from '@playwright/test';
test('mock API success and failure', async ({ page }) => {
  await page.route('http://demo.test/', (r) =>
    r.fulfill({
      contentType: 'text/html',
      body: '<button>Load</button><output role="status"></output><script>document.querySelector("button").onclick=async()=>{const r=await fetch("/api/items");document.querySelector("output").textContent=r.ok?(await r.json()).name:"Unavailable"}</script>',
    }),
  );
  let fail = false;
  await page.route('http://demo.test/api/items', (r) =>
    r.fulfill({ status: fail ? 503 : 200, json: { name: 'Synthetic item' } }),
  );
  await page.goto('http://demo.test/');
  await page.getByRole('button', { name: 'Load' }).click();
  await expect(page.getByRole('status')).toHaveText('Synthetic item');
  fail = true;
  await page.getByRole('button', { name: 'Load' }).click();
  await expect(page.getByRole('status')).toHaveText('Unavailable');
});
