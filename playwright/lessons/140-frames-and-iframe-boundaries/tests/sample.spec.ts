import { test, expect } from '@playwright/test';
test('scope identical controls to their frame', async ({ page }) => {
  await page.setContent(
    `<label>Name <input value="outer"></label><iframe title="Payment demo" srcdoc='<label>Name <input></label><button onclick="document.querySelector(&quot;output&quot;).textContent=document.querySelector(&quot;input&quot;).value">Save</button><output role="status"></output>'></iframe>`,
  );
  const frame = page.frameLocator('iframe[title="Payment demo"]');
  await frame.getByLabel('Name').fill('synthetic');
  await frame.getByRole('button', { name: 'Save' }).click();
  await expect(frame.getByRole('status')).toHaveText('synthetic');
  await expect(page.getByLabel('Name')).toHaveValue('outer');
});
