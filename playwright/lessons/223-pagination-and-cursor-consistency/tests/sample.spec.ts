import { test } from '../server';
import { expect } from '@playwright/test';
test('Pagination and cursor consistency', async ({ request, url }) => {
  const a = await (await request.get(url + '/products')).json();
  expect(a.items.map((r: { id: string }) => r.id)).toEqual(['1', '2']);
  expect(a.next).toBe('2');
  const b = await (await request.get(url + '/products', { params: { cursor: a.next } })).json();
  expect(b.items.map((r: { id: string }) => r.id)).toEqual(['3']);
  expect(b.next).toBeNull();
  expect(new Set([...a.items, ...b.items].map((r) => r.id)).size).toBe(3);
});
