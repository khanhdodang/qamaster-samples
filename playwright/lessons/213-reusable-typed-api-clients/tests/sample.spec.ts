import { test } from '../server';
import { expect } from '@playwright/test';
import { ProductApi, type CreateProduct, type Product } from '../src/api';

test('Reusable typed API clients', async ({ request, apiBase }) => {
  const client = new ProductApi(apiBase, request);
  expect(await client.list()).toEqual([{ id: '1', name: 'Apple' }]);
  expect(await client.create({ id: '2', name: 'Pear' })).toEqual({ id: '2', name: 'Pear' });
});
