import { test, expect, type Page } from '@playwright/test';

// The reference is an independently specified, fixed local design. It is
// rendered every run, not generated from the candidate under test. No missing
// PNG can be silently accepted, and no snapshot-update flag is required.
const reference = `<!doctype html><html lang="en"><head><title>Reference</title></head>
<body style="margin:0;background:#fff;font:16px/20px Arial,sans-serif">
  <main style="box-sizing:border-box;width:280px;padding:16px;background:#fff;color:#102e4b;border:2px solid #102e4b">
    <h1 style="font-size:20px;line-height:24px;margin:0 0 12px">Checkout</h1>
    <label for="reference-email" style="display:block;font-size:14px;line-height:20px;margin:0 0 4px">Email</label>
    <input id="reference-email" type="email" style="box-sizing:border-box;display:block;width:100%;height:36px;border:1px solid #475569;border-radius:0;padding:6px 8px;font:inherit;margin:0 0 12px;color:#102e4b;background:#fff;appearance:none">
    <button type="button" style="display:block;width:100%;height:40px;border:0;border-radius:0;padding:0;background:#102e4b;color:#fff;font:inherit;cursor:pointer">Submit</button>
  </main>
</body></html>`;

// The example implementation uses a separate stylesheet and independently
// declared form controls. Changing this stylesheet must not change the oracle.
const candidate = `<!doctype html><html lang="en"><head><title>Checkout</title>
<style>
  body { margin:0; background:#fff; font:16px/20px Arial,sans-serif; }
  .checkout { box-sizing:border-box; width:280px; padding:16px; background:#fff; color:#102e4b; border:2px solid #102e4b; }
  .checkout h1 { font-size:20px; line-height:24px; margin:0 0 12px; }
  .checkout label { display:block; font-size:14px; line-height:20px; margin:0 0 4px; }
  .checkout input { box-sizing:border-box; display:block; width:100%; height:36px; border:1px solid #475569; border-radius:0; padding:6px 8px; font:inherit; margin:0 0 12px; color:#102e4b; background:#fff; appearance:none; }
  .checkout button { display:block; width:100%; height:40px; border:0; border-radius:0; padding:0; background:#102e4b; color:#fff; font:inherit; cursor:pointer; }
  .checkout :focus-visible { outline:2px solid #005fcc; outline-offset:2px; }
</style></head><body>
  <main class="checkout">
    <h1>Checkout</h1>
    <label for="email">Email</label>
    <input id="email" type="email">
    <button type="button">Submit</button>
  </main>
</body></html>`;

async function screenshot(page: Page): Promise<Buffer> {
  return page.getByRole('main').screenshot({ animations: 'disabled', scale: 'css' });
}

// Decode PNGs to RGBA in the local browser so metadata/compression differences
// do not become false visual failures. The fixture expects exact pixels; this
// is not a suitable uncalibrated tolerance policy for cross-platform products.
async function comparePixels(page: Page, expected: Buffer, actual: Buffer) {
  return page.evaluate(
    async ({ referencePng, candidatePng }) => {
      async function rgba(png: string) {
        const decoded = atob(png);
        const bytes = new Uint8Array(decoded.length);
        for (let index = 0; index < decoded.length; index++)
          bytes[index] = decoded.charCodeAt(index);
        const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
        try {
          const canvas = document.createElement('canvas');
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Canvas 2D context unavailable');
          context.drawImage(bitmap, 0, 0);
          return {
            width: bitmap.width,
            height: bitmap.height,
            data: context.getImageData(0, 0, canvas.width, canvas.height).data,
          };
        } finally {
          bitmap.close();
        }
      }
      const a = await rgba(referencePng);
      const b = await rgba(candidatePng);
      if (a.width !== b.width || a.height !== b.height) {
        return {
          referenceSize: [a.width, a.height],
          candidateSize: [b.width, b.height],
          mismatchedPixels: null,
        };
      }
      let mismatchedPixels = 0;
      for (let index = 0; index < a.data.length; index += 4) {
        if (
          a.data[index] !== b.data[index] ||
          a.data[index + 1] !== b.data[index + 1] ||
          a.data[index + 2] !== b.data[index + 2] ||
          a.data[index + 3] !== b.data[index + 3]
        )
          mismatchedPixels++;
      }
      return {
        referenceSize: [a.width, a.height],
        candidateSize: [b.width, b.height],
        mismatchedPixels,
      };
    },
    { referencePng: expected.toString('base64'), candidatePng: actual.toString('base64') },
  );
}

test('independent reference detects a visual regression and matches again after restoration', async ({
  page,
}) => {
  await page.setContent(reference);
  const baseline = await screenshot(page);
  await page.setContent(candidate);
  const original = await screenshot(page);
  const matched = await comparePixels(page, baseline, original);
  expect(matched.referenceSize).toEqual([280, 184]);
  expect(matched.candidateSize).toEqual(matched.referenceSize);
  expect(
    matched.mismatchedPixels,
    'Candidate must match the independently specified reference',
  ).toBe(0);

  // Negative control: the same semantic names still work, but appearance changes.
  const panel = page.getByRole('main');
  await panel.evaluate((element) => {
    element.style.backgroundColor = '#ffe7d6';
  });
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  const changed = await comparePixels(page, baseline, await screenshot(page));
  expect(changed.candidateSize).toEqual(changed.referenceSize);
  expect(changed.mismatchedPixels, 'Changed background must be detected').toBeGreaterThan(0);

  // Restoring the design must remove the difference, not create a new baseline.
  await panel.evaluate((element) => {
    element.style.removeProperty('background-color');
  });
  const restored = await comparePixels(page, baseline, await screenshot(page));
  expect(restored.candidateSize).toEqual(restored.referenceSize);
  expect(restored.mismatchedPixels).toBe(0);
});

test('accessible names, label association, keyboard order and focus indication', async ({
  page,
}) => {
  await page.setContent(candidate);
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  const email = page.getByRole('textbox', { name: 'Email' });
  const submit = page.getByRole('button', { name: 'Submit' });
  await expect(email).toBeVisible();
  await expect(submit).toBeVisible();

  // Negative control: a visually present label is not necessarily associated.
  await page.locator('label').evaluate((label) => label.removeAttribute('for'));
  await expect(email).toHaveCount(0);
  await expect(page.getByText('Email', { exact: true })).toBeVisible();
  await page.locator('label').evaluate((label) => label.setAttribute('for', 'email'));
  await expect(email).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(email).toBeFocused();
  await expect(email).toHaveCSS('outline-style', 'solid');
  await expect(email).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Tab');
  await expect(submit).toBeFocused();
  await expect(submit).toHaveCSS('outline-style', 'solid');
  await expect(submit).toHaveCSS('outline-width', '2px');
});
