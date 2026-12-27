import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
try {
  const page = await browser.newPage({
    viewport: { width: 600, height: 300 },
    deviceScaleFactor: 1,
  });
  await page.setContent(
    '<style>body{font-family:sans-serif}main{width:360px;height:80px}#time{display:block;width:120px}</style><main><h1>Order ready</h1><span id="time">10:00</span></main>',
  );
  const main = page.locator('main'),
    time = page.locator('#time');
  const before = await main.screenshot({ animations: 'disabled', mask: [time] });
  await time.evaluate((e) => (e.textContent = '11:30'));
  const afterVolatile = await main.screenshot({ animations: 'disabled', mask: [time] });
  assert.ok(before.equals(afterVolatile), 'only explicitly volatile text changes');
  await page.getByRole('heading').evaluate((e) => (e.textContent = 'Order failed'));
  const changed = await main.screenshot({ animations: 'disabled', mask: [time] });
  assert.ok(!before.equals(changed), 'real heading change remains observable');
  console.log('PASS scoped masking comparison');
} finally {
  await browser.close();
}
