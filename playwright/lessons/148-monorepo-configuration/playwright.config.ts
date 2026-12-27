import { defineConfig } from '@playwright/test';
export default defineConfig({
  projects: [
    { name: 'web', testDir: './packages/web/tests' },
    { name: 'admin', testDir: './packages/admin/tests' },
  ],
});
