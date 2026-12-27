import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
try {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  let mode = 'error',
    calls = 0;
  await ctx.route('https://fixture.invalid/**', async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === '/') {
      await route.fulfill({
        contentType: 'text/html',
        body: '<button>Load order</button><p role="status">Ready</p><script>document.querySelector("button").onclick=async()=>{const p=document.querySelector("p");try{const r=await fetch("/order");p.textContent=r.ok?"Order "+(await r.json()).id:"Service unavailable"}catch{p.textContent="Network unavailable"}}</script>',
      });
      return;
    }
    if (url.pathname !== '/order') {
      await route.abort();
      return;
    }
    calls++;
    if (mode === 'network') {
      await route.abort();
      return;
    }
    await route.fulfill({
      status: mode === 'error' ? 503 : 200,
      contentType: 'application/json',
      body: JSON.stringify(mode === 'error' ? { error: 'demo' } : { id: 'ORDER-DEMO' }),
    });
  });
  await page.goto('https://fixture.invalid/');
  const button = page.getByRole('button', { name: 'Load order' }),
    status = page.getByRole('status');
  for (const [next, expected] of [
    ['error', 'Service unavailable'],
    ['network', 'Network unavailable'],
    ['success', 'Order ORDER-DEMO'],
  ]) {
    mode = next;
    await button.click();
    await status.getByText(expected, { exact: true }).waitFor();
    assert.equal(await status.textContent(), expected);
  }
  assert.equal(calls, 3);
  console.log('PASS HTTP error vs network error vs success');
} finally {
  await browser.close();
}
