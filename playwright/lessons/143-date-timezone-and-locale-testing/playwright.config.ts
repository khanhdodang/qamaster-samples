import { defineConfig } from '@playwright/test';
export default defineConfig({
  projects: [
    { name: 'utc', use: { timezoneId: 'UTC', locale: 'en-GB' } },
    { name: 'los-angeles', use: { timezoneId: 'America/Los_Angeles', locale: 'en-US' } },
  ],
});
