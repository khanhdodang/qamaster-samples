import { test, expect } from '@playwright/test';
import { test as base } from '@playwright/test';
const fixtureTest = base.extend<{ cart: string[] }>({
  cart: async ({}, use) => {
    const cart: string[] = [];
    try {
      await use(cart);
    } finally {
      cart.length = 0;
    }
  },
});
fixtureTest('mutate test-scoped cart', async ({ cart }) => {
  expect(cart).toEqual([]);
  cart.push('apple');
  expect(cart).toEqual(['apple']);
});
fixtureTest('another test starts with empty cart', async ({ cart }) => {
  expect(cart).toEqual([]);
});
