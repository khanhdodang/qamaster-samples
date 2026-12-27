import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
try {
  const page = await browser.newPage();
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
  await page.setContent(
    '<p id="remaining" role="status">Active</p><script>setTimeout(()=>document.querySelector("#remaining").textContent="Expired",30000)</script>',
  );
  assert.equal(await page.getByRole('status').textContent(), 'Active');
  await page.clock.runFor(29999);
  assert.equal(await page.getByRole('status').textContent(), 'Active');
  await page.clock.runFor(1);
  assert.equal(await page.getByRole('status').textContent(), 'Expired');
  console.log('PASS clock boundary');
} finally {
  await browser.close();
}
