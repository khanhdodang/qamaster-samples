import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
class CheckoutPage {
  constructor(private readonly page: Page) {}
  async open() {
    await this.page.setContent(
      '<label>Quantity <input type="number"></label><button onclick="document.querySelector(\'output\').textContent=document.querySelector(\'input\').value">Confirm</button><output role="status"></output>',
    );
  }
  async confirm(quantity: number) {
    await this.page.getByLabel('Quantity').fill(String(quantity));
    await this.page.getByRole('button', { name: 'Confirm' }).click();
  }
  get status() {
    return this.page.getByRole('status');
  }
}
test('page object exposes actions; test owns assertions', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.open();
  await checkout.confirm(3);
  await expect(checkout.status).toHaveText('3');
});
