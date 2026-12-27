import { defineConfig } from '@playwright/test';
export default defineConfig({
  timeout: 15000,
  expect: { timeout: 5000 },
  use: { actionTimeout: 4000 },
});
