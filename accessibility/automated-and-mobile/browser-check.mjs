import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH
    ? { executablePath: process.env.CHROMIUM_PATH, headless: true }
    : { headless: true },
);
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.setContent(readFileSync(new URL('./fixture.html', import.meta.url), 'utf8'));
  const state = async () => new AxeBuilder({ page }).withRules(['button-name']).analyze();
  assert.equal(
    (await state()).violations.length,
    0,
    'hidden dialog intentionally untested initially',
  );
  await page.getByRole('button', { name: 'Confirm order', exact: true }).click();
  assert.equal(await page.getByRole('dialog').isVisible(), true);
  const opened = await state();
  assert.ok(
    opened.violations.some(
      (v) => v.id === 'button-name' && v.nodes.some((n) => n.target.includes('#broken')),
    ),
    'open state catches unlabeled button',
  );
  await page.locator('#broken').evaluate((el) => (el.textContent = 'Confirm'));
  assert.equal(
    (await state()).violations.length,
    0,
    'labeled button passes scoped rule after repair',
  );
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  assert.equal(await page.getByRole('dialog').isVisible(), false);
  const button = page.getByRole('button', { name: 'Remove Book A', exact: true });
  assert.equal(await button.count(), 1);
  await button.click();
  assert.equal(await page.locator('#a').count(), 0);
  assert.equal(await page.locator('#b').count(), 1);
  assert.equal(await page.getByRole('status').textContent(), 'Book A removed');
  console.log(
    'PASS: Chromium, scoped axe button-name and role-based functional result. Manual AT/WCAG coverage not claimed.',
  );
} finally {
  await browser.close();
}
