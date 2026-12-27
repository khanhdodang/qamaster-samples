import { test, expect } from '@playwright/test';
test('same instant has different local calendar dates', async ({ page }, info) => {
  await page.setContent(
    '<output role="status"></output><script>const d=new Date("2026-01-01T01:00:00Z");document.querySelector("output").textContent=[d.getFullYear(),d.getMonth()+1,d.getDate()].join("-")</script>',
  );
  await expect(page.getByRole('status')).toHaveText(
    info.project.name === 'utc' ? '2026-1-1' : '2025-12-31',
  );
  expect(await page.evaluate(() => navigator.language)).toBe(
    info.project.name === 'utc' ? 'en-GB' : 'en-US',
  );
});
