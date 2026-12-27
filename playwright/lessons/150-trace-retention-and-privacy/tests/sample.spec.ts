import { test, expect } from '@playwright/test';
test('capture only synthetic demo data', async ({ page }) => {
  await page.setContent(
    '<label>Demo reference <input></label><button>Save</button><output role="status"></output><script>document.querySelector("button").onclick=()=>document.querySelector("output").textContent=document.querySelector("input").value</script>',
  );
  await page.getByLabel('Demo reference').fill('SYNTHETIC-001');
  await page.getByRole('button').click();
  await expect(page.getByRole('status')).toHaveText('SYNTHETIC-001');
});
