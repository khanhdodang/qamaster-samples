import { test, expect } from '@playwright/test';
test('locate controls inside an open shadow root', async ({ page }) => {
  await page.setContent(
    '<div id="widget"></div><script>const root=document.querySelector("#widget").attachShadow({mode:"open"});root.innerHTML="<button>Confirm</button><output role=status></output>";root.querySelector("button").onclick=()=>root.querySelector("output").textContent="Confirmed"</script>',
  );
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByRole('status')).toHaveText('Confirmed');
});
