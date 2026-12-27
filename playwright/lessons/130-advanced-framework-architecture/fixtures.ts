import { test as base } from '@playwright/test';
import { Checkout } from './pages/checkout';
export const test = base.extend<{ checkout: Checkout }>({
  checkout: async ({ page }, use) => {
    await use(new Checkout(page));
  },
});
export { expect } from '@playwright/test';
