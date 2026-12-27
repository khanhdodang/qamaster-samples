import { test } from '../server';
import { expect } from '@playwright/test';
test('Negative payload and schema cases', async ({ request, url }) => {
  const cases = [
    { data: { name: 4, price: 2 }, status: 400 },
    { data: { name: 'Pear', price: '2' }, status: 400 },
    { data: { name: 'Pear', price: 2, extra: true }, status: 400 },
    { data: { name: 'Pear', price: 2 }, status: 201 },
  ];
  for (const c of cases) {
    const r = await request.post(url + '/products', {
      data: { id: 'neg-' + cases.indexOf(c), ...c.data },
    });
    expect(r.status()).toBe(c.status);
  }
});
