import { test, expect } from '@playwright/test';
test('responsive layout and emulated touch', async ({ page }) => {
  await page.setContent(
    '<meta name="viewport" content="width=device-width,initial-scale=1"><style>button{min-height:44px}@media(max-width:600px){main{display:block}}@media(min-width:601px){main{display:flex}}</style><main><button>Open</button><output role="status"></output></main><script>document.querySelector("button").onclick=()=>document.querySelector("output").textContent="Opened"</script>',
  );
  await expect(page.getByRole('main')).toHaveCSS('display', 'block');
  await page.getByRole('button', { name: 'Open' }).tap();
  await expect(page.getByRole('status')).toHaveText('Opened');
});
