import { test, expect, type Page } from '@playwright/test';

// A deliberately local fixture. The same two actions remain available in both
// layouts; only their DOM order changes. Each action writes its own observable
// outcome, independent of the locator that was used to activate it.
const button = (action: 'Save' | 'Cancel') =>
  `<button type="button" data-action="${action.toLowerCase()}">${action}</button>`;

async function openLayout(page: Page, order: readonly ('Save' | 'Cancel')[]) {
  await page.setContent(`<!doctype html><html lang="en"><head><title>Checkout actions</title></head>
    <body><main><h1>Checkout actions</h1>
    <div class="actions">${order.map(button).join('')}</div>
    <output role="status">Ready</output></main>
    <script>
      document.querySelectorAll('[data-action]').forEach(action => {
        action.addEventListener('click', () => {
          const outcome = action.dataset.action === 'save' ? 'Saved' : 'Cancelled';
          document.querySelector('output').textContent = outcome;
        });
      });
    </script></body></html>`);
  await expect(page.getByRole('heading', { name: 'Checkout actions' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('Ready');
}

test('original layout: positional CSS appears correct and exact Save role is correct', async ({
  page,
}) => {
  await openLayout(page, ['Save', 'Cancel']);
  const positional = page.locator('.actions > button:first-child');
  const save = page.getByRole('button', { name: 'Save', exact: true });

  await expect(positional).toHaveCount(1);
  await expect(positional).toHaveText('Save');
  await positional.click();
  await expect(page.getByRole('status')).toHaveText('Saved');

  // Reset through the independent Cancel action so the Save assertion cannot
  // accidentally pass on the previous click's status.
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Cancelled');
  // The stable locator is based on user intent, not DOM position.
  await expect(save).toHaveCount(1);
  await save.click();
  await expect(page.getByRole('status')).toHaveText('Saved');
});

test('reordered layout: positional CSS selects the wrong action; exact Save role still saves', async ({
  page,
}) => {
  await openLayout(page, ['Cancel', 'Save']);
  const positional = page.locator('.actions > button:first-child');
  const save = page.getByRole('button', { name: 'Save', exact: true });

  // A locator that resolves uniquely can still be wrong. Assert the expected
  // mismatch and benign fixture outcome rather than make this suite red.
  await expect(positional).toHaveCount(1);
  await expect(positional).toHaveText('Cancel');
  await expect(positional).not.toHaveText('Save');
  await positional.click();
  await expect(page.getByRole('status')).toHaveText('Cancelled');

  // The same unchanged semantic locator now selects Save in the second position.
  await expect(save).toHaveCount(1);
  await expect(save).toBeEnabled();
  await save.click();
  await expect(page.getByRole('status')).toHaveText('Saved');
});
