import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const source = await readFile(new URL('./form.html', import.meta.url), 'utf8');
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
});
test.after(async () => browser.close());
async function fixture(t, html = source, width = 800) {
  const context = await browser.newContext({ viewport: { width, height: 720 } });
  t.after(async () => context.close());
  const page = await context.newPage();
  await page.route('**/*', (route) => route.abort()); // no external network, use local content
  await page.setContent(html);
  return page;
}
async function focused(page, id) {
  assert.equal(await page.evaluate(() => document.activeElement.id), id);
}
async function invalidState(page, field, isInvalid) {
  const input = page.locator('#' + field);
  assert.equal(await input.getAttribute('aria-invalid'), isInvalid ? 'true' : null);
  assert.equal(
    await input.getAttribute('aria-describedby'),
    field + '-hint' + (isInvalid ? ' ' + field + '-error' : ''),
  );
  assert.equal(await page.locator('#' + field + '-error').isVisible(), isInvalid);
  if (isInvalid)
    assert.ok(
      (await page.locator('#' + field + '-error').textContent()).includes(
        field === 'email' ? 'Email address' : 'Quantity',
      ),
    );
}
test('initial form labels, hints, keyboard sequence and no premature errors', async (t) => {
  const page = await fixture(t);
  assert.equal(
    await page.getByRole('textbox', { name: 'Email address (required)', exact: true }).count(),
    1,
  );
  assert.equal(
    await page.getByRole('textbox', { name: 'Quantity (required)', exact: true }).count(),
    1,
  );
  assert.equal(
    await page.getByRole('textbox', { name: 'Delivery note (optional)', exact: true }).count(),
    1,
  );
  assert.equal(await page.locator('#error-summary').isVisible(), false);
  await invalidState(page, 'email', false);
  await invalidState(page, 'quantity', false);
  await page.keyboard.press('Tab');
  await focused(page, 'email');
  await page.keyboard.press('Tab');
  await focused(page, 'quantity');
  await page.keyboard.press('Tab');
  await focused(page, 'note');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Check order');
  await page.keyboard.press('Shift+Tab');
  await focused(page, 'note');
});
test('invalid keyboard submission focuses a named summary whose links target fields', async (t) => {
  const page = await fixture(t);
  await page.locator('#email').fill('broken');
  await page.locator('#quantity').fill('0');
  await page.locator('#note').fill('Fictional note');
  await page.getByRole('button', { name: 'Check order' }).focus();
  await page.keyboard.press('Enter');
  await focused(page, 'error-summary');
  assert.equal(await page.getByRole('region', { name: 'Correct the following fields' }).count(), 1);
  assert.equal(await page.locator('#error-summary a').count(), 2);
  await invalidState(page, 'email', true);
  await invalidState(page, 'quantity', true);
  assert.equal(await page.locator('#note').inputValue(), 'Fictional note');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '#email');
  await page.keyboard.press('Enter');
  await focused(page, 'email');
  await page.locator('#error-summary a[href="#quantity"]').focus();
  await page.keyboard.press('Enter');
  await focused(page, 'quantity');
});
test('correction removes only resolved error and preserves input/focus; resubmit resolves', async (t) => {
  const page = await fixture(t);
  await page.locator('#email').fill('broken');
  await page.locator('#quantity').fill('0');
  await page.locator('#note').fill('Fictional note');
  await page.getByRole('button', { name: 'Check order' }).click();
  await page.locator('#error-summary a[href="#email"]').click();
  await page.locator('#email').fill('learner@example.test');
  await focused(page, 'email');
  await invalidState(page, 'email', false);
  await invalidState(page, 'quantity', true);
  assert.equal(await page.locator('#error-summary a').count(), 1);
  assert.equal(await page.locator('#quantity').inputValue(), '0');
  assert.equal(await page.locator('#note').inputValue(), 'Fictional note');
  await page.locator('#error-summary a[href="#quantity"]').click();
  await page.locator('#quantity').fill('2');
  await focused(page, 'quantity');
  await invalidState(page, 'quantity', false);
  assert.equal(await page.locator('#error-summary').isVisible(), false);
  await page.getByRole('button', { name: 'Check order' }).click();
  assert.equal(
    await page.getByRole('status').textContent(),
    'Practice order checked. Nothing was sent.',
  );
  assert.equal(await page.locator('#note').inputValue(), 'Fictional note');
  assert.equal(await page.locator('#email').inputValue(), 'learner@example.test');
  await page.locator('#quantity').fill('1.5');
  assert.equal(await page.getByRole('status').textContent(), '');
  await invalidState(page, 'quantity', true);
});
test('quantity boundaries reject invalid values without altering input', async (t) => {
  const page = await fixture(t);
  await page.locator('#email').fill('learner@example.test');
  for (const value of ['', '0', '6', '1.5', 'NaN']) {
    await page.locator('#quantity').fill(value);
    await page.getByRole('button', { name: 'Check order' }).click();
    await invalidState(page, 'quantity', true);
    assert.equal(await page.locator('#quantity').inputValue(), value);
    assert.equal(await page.getByRole('status').textContent(), '');
  }
  for (const value of ['1', '5']) {
    await page.locator('#quantity').fill(value);
    await page.getByRole('button', { name: 'Check order' }).click();
    await invalidState(page, 'quantity', false);
    assert.match(await page.getByRole('status').textContent(), /Practice order checked/);
  }
});
test('negative control: broken aria-describedby target fails the actual contract', async (t) => {
  const page = await fixture(
    t,
    source.replace("rule.hint+' '+rule.error", "rule.hint+' missing-id'"),
  );
  await page.getByRole('button', { name: 'Check order' }).click();
  await assert.rejects(() => invalidState(page, 'email', true), { name: 'AssertionError' });
});
test('negative control: removed summary focus fails the actual focus check', async (t) => {
  const page = await fixture(
    t,
    source.replace('if (submit && invalid.length) summary.focus();', ''),
  );
  await page.getByRole('button', { name: 'Check order' }).focus();
  await page.keyboard.press('Enter');
  await assert.rejects(() => focused(page, 'error-summary'), { name: 'AssertionError' });
});
test('narrow viewport keeps error links reachable without horizontal overflow', async (t) => {
  const page = await fixture(t, source, 320);
  await page.getByRole('button', { name: 'Check order' }).click();
  await focused(page, 'error-summary');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await focused(page, 'email');
});
