import { defineConfig } from '@playwright/test';
export default defineConfig({ use: { trace: 'retain-on-failure' }, reporter: 'list' });
