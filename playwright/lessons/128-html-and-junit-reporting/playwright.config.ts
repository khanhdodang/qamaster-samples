import { defineConfig } from '@playwright/test';
export default defineConfig({
  reporter: [['list'], ['html', { open: 'never' }], ['junit', { outputFile: 'reports/junit.xml' }]],
});
