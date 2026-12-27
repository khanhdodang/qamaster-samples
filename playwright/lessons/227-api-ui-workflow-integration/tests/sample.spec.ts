import { test } from '../server';
import { expect } from '@playwright/test';

test('API/UI workflow integration', async ({ request, url, page }) => {
  expect(
    (await request.post(url + '/records', { data: { id: '1', name: 'Demo product' } })).status(),
  ).toBe(201);
  await page.goto(url);
  await expect(page.getByRole('listitem')).toHaveText('Demo product');
});
