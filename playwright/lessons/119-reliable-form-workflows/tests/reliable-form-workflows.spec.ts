import { test, expect, type Page } from '@playwright/test';

// Self-contained checkout form; all submitted values remain in the fixture.
// novalidate lets this exercise assert deterministic inline validation feedback.
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Checkout form</title></head>
<body><main><h1>Checkout form</h1>
  <form novalidate>
    <label for="email">Email</label>
    <input id="email" type="email" required aria-describedby="email-error" aria-invalid="false">
    <p id="email-error" role="alert"></p>
    <label for="quantity">Quantity</label>
    <input id="quantity" type="number" required min="1" max="5" step="1" aria-describedby="quantity-error" aria-invalid="false">
    <p id="quantity-error" role="alert"></p>
    <button type="submit">Submit order</button>
  </form>
  <p role="status">Not submitted</p>
</main><script>
  const form = document.querySelector('form');
  const email = document.querySelector('#email');
  const quantity = document.querySelector('#quantity');
  const status = document.querySelector('[role=status]');
  function validate(input, message) {
    const valid = input.validity.valid;
    input.setAttribute('aria-invalid', String(!valid));
    document.querySelector('#' + input.id + '-error').textContent = valid ? '' : message;
    return valid;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const emailValid = validate(email, 'Enter a valid email address.');
    const quantityValid = validate(quantity, 'Choose a whole number from 1 to 5.');
    if (!emailValid || !quantityValid) {
      status.textContent = 'Not submitted';
      (emailValid ? quantity : email).focus();
      return;
    }
    status.textContent = 'Order accepted: ' + email.value + ' × ' + quantity.value;
  });
</script></body></html>`;

async function openForm(page: Page) {
  await page.goto(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
  await expect(page.getByRole('heading', { name: 'Checkout form' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('Not submitted');
}

test('invalid form shows field errors, then valid correction submits the exact input', async ({
  page,
}) => {
  await openForm(page);
  const email = page.getByRole('textbox', { name: 'Email' });
  const quantity = page.getByRole('spinbutton', { name: 'Quantity' });
  const submit = page.getByRole('button', { name: 'Submit order' });

  await email.fill('not-an-email');
  await quantity.fill('0');
  await submit.click();
  await expect(page.getByText('Enter a valid email address.', { exact: true })).toBeVisible();
  await expect(page.getByText('Choose a whole number from 1 to 5.', { exact: true })).toBeVisible();
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await expect(quantity).toHaveAttribute('aria-invalid', 'true');
  await expect(email).toBeFocused();
  await expect(page.getByRole('status')).toHaveText('Not submitted');

  await email.fill('learner@example.invalid');
  await quantity.fill('2');
  await submit.click();
  await expect(email).toHaveAttribute('aria-invalid', 'false');
  await expect(quantity).toHaveAttribute('aria-invalid', 'false');
  await expect(page.getByText('Enter a valid email address.', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Choose a whole number from 1 to 5.', { exact: true })).toHaveCount(
    0,
  );
  await expect(page.getByRole('status')).toHaveText('Order accepted: learner@example.invalid × 2');
});

test('quantity boundary rejects 6 and accepts 5 on an independent form page', async ({ page }) => {
  await openForm(page);
  const email = page.getByRole('textbox', { name: 'Email' });
  const quantity = page.getByRole('spinbutton', { name: 'Quantity' });
  const submit = page.getByRole('button', { name: 'Submit order' });

  await email.fill('boundary@example.invalid');
  await quantity.fill('6');
  await submit.click();
  await expect(quantity).toBeFocused();
  await expect(quantity).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByRole('status')).toHaveText('Not submitted');

  await quantity.fill('5');
  await submit.click();
  await expect(quantity).toHaveAttribute('aria-invalid', 'false');
  await expect(page.getByRole('status')).toHaveText('Order accepted: boundary@example.invalid × 5');
});
