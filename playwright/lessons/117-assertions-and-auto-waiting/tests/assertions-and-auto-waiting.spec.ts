import { test, expect } from '@playwright/test';

// The two timers are fixture behavior, not sleeps in the test.
// The local data URL needs no external application or network.
const html = `<!doctype html><html lang="en"><head><title>Order review</title></head>
<body><main>
  <h1>Order review</h1>
  <button id="prepare">Prepare order</button>
  <button id="confirm" disabled>Confirm order</button>
  <p role="status">Awaiting preparation</p>
</main>
<script>
  document.querySelector('#prepare').addEventListener('click', () => {
    document.querySelector('#prepare').disabled = true;
    document.querySelector('[role=status]').textContent = 'Preparing order';
    setTimeout(() => {
      document.querySelector('#confirm').disabled = false;
      document.querySelector('[role=status]').textContent = 'Ready to confirm';
    }, 250);
  });
  document.querySelector('#confirm').addEventListener('click', () => {
    document.querySelector('#confirm').disabled = true;
    document.querySelector('[role=status]').textContent = 'Processing order';
    setTimeout(() => {
      document.querySelector('[role=status]').textContent = 'Order confirmed';
    }, 250);
  });
</script></body></html>`;

test('auto-wait for enabled action and web-first assertion for completed order', async ({
  page,
}) => {
  await page.goto(`data:text/html,${encodeURIComponent(html)}`);
  const status = page.getByRole('status');
  const confirm = page.getByRole('button', { name: 'Confirm order' });
  await expect(page.getByRole('heading', { name: 'Order review' })).toBeVisible();
  await expect(confirm).toBeDisabled();
  await expect(status).toHaveText('Awaiting preparation');

  await page.getByRole('button', { name: 'Prepare order' }).click();
  // No fixed delay or force: click waits for the control to become actionable.
  await confirm.click();
  // This assertion retries until the observable asynchronous result is complete.
  await expect(status).toHaveText('Order confirmed');
  await expect(confirm).toBeDisabled();
});
