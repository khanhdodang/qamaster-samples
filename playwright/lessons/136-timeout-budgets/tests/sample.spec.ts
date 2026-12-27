import { test, expect } from '@playwright/test';
test('wait for observable readiness within a budget', async ({ page }) => {
  await page.setContent(
    '<button disabled>Continue</button><script>setTimeout(()=>document.querySelector("button").disabled=false,200)</script>',
  );
  await expect(page.getByRole('button')).toBeEnabled({ timeout: 3000 });
  await page.getByRole('button').click({ timeout: 3000 });
});
