import { test, expect } from '@playwright/test';
test('same semantic behavior in each browser', async ({ page }) => {
  await page.setContent(
    '<label>Name <input></label><button>Save</button><output role="status"></output><script>document.querySelector("button").onclick=()=>document.querySelector("output").textContent=document.querySelector("input").value</script>',
  );
  await page.getByLabel('Name').fill('Demo');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('status')).toHaveText('Demo');
});
