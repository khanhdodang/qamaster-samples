import { test, expect } from '@playwright/test';
test('keyboard activation and pointer hover', async ({ page }) => {
  await page.setContent(
    '<button>Activate</button><output role="status"></output><script>const b=document.querySelector("button"),o=document.querySelector("output");b.onmouseenter=()=>o.textContent="Hovered";b.onclick=()=>o.textContent="Activated"</script>',
  );
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Activated');
  await page.getByRole('button').hover();
  await expect(page.getByRole('status')).toHaveText('Hovered');
});
