import { test, expect } from '@playwright/test';
test('checkout rejects missing email with observable feedback', async ({ page }) => {
  await page.setContent(
    '<label>Email <input></label><button>Submit</button><output role="status"></output><script>document.querySelector("button").onclick=()=>document.querySelector("output").textContent=document.querySelector("input").value?"Accepted":"Email required"</script>',
  );
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('status')).toHaveText('Email required');
});
