import { test, expect } from '@playwright/test';
import { Checkout } from '../checkout';
test('valid order', { tag: '@smoke' }, async ({ page }) => {
  const c = new Checkout(page);
  await c.open();
  await c.submit('demo@example.invalid', 2);
  await expect(c.status).toHaveText('Order accepted: 30');
});
test('missing email', async ({ page }) => {
  const c = new Checkout(page);
  await c.open();
  await c.submit('', 2);
  await expect(c.status).toHaveText('Email required');
});
test('invalid quantity', async ({ page }) => {
  const c = new Checkout(page);
  await c.open();
  await c.submit('demo@example.invalid', 0);
  await expect(c.status).toHaveText('Invalid quantity');
});
