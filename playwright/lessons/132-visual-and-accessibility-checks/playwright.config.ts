import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    browserName: 'chromium',
    viewport: { width: 800, height: 600 },
    deviceScaleFactor: 1,
    headless: true,
    // Optional compatible binary for authorized local environments.
    launchOptions: process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : undefined,
  },
});
