import { test } from '../server';
import { expect } from '@playwright/test';
import { ProductApi, type CreateProduct, type Product } from '../src/api';

test('typed request yields a runtime-validated response without optional fields', async ({
  request,
  apiBase,
}) => {
  const input: CreateProduct = { id: '2', name: 'Pear' };
  const result: Product = await new ProductApi(apiBase, request).create(input);
  expect(result).toEqual(input);
});

test('optional string description is valid; unrelated provider field is ignored', async ({
  playwright,
  apiBase,
}) => {
  const context = await playwright.request.newContext({
    extraHTTPHeaders: { 'x-demo-response-shape': 'described' },
  });
  try {
    const response: Product = await new ProductApi(apiBase, context).create({
      id: 'described',
      name: 'Pear',
    });
    expect(response).toEqual({ id: 'described', name: 'Pear', description: 'Synthetic product' });
  } finally {
    await context.dispose();
  }
});

for (const scenario of [
  { shape: 'missing-id', actual: { name: 'Pear' }, error: 'id must be a nonempty string' },
  { shape: 'bad-name', actual: { id: 'raw', name: 42 }, error: 'name must be a nonempty string' },
  {
    shape: 'bad-description',
    actual: { id: 'raw', name: 'Pear', description: null },
    error: 'description must be a string when present',
  },
]) {
  test('reject malformed HTTP 201: ' + scenario.shape, async ({ playwright, apiBase }) => {
    const context = await playwright.request.newContext({
      extraHTTPHeaders: { 'x-demo-response-shape': scenario.shape },
    });
    try {
      const raw = await context.post(apiBase + '/products', { data: { id: 'raw', name: 'Pear' } });
      expect(raw.status()).toBe(201);
      expect(await raw.json()).toEqual(scenario.actual);

      // A compile-time Product or forced assertion cannot validate this JSON.
      await expect(
        new ProductApi(apiBase, context).create({ id: 'checked', name: 'Pear' }),
      ).rejects.toThrow('Invalid product response: ' + scenario.error);
    } finally {
      await context.dispose();
    }
  });
}

test('server-rejected input fails before response model parsing', async ({ request, apiBase }) => {
  const raw = await request.post(apiBase + '/products', { data: { id: '', name: 'Pear' } });
  expect(raw.status()).toBe(400);
  expect(await raw.json()).toEqual({ error: 'invalid' });
  await expect(new ProductApi(apiBase, request).create({ id: '', name: 'Pear' })).rejects.toThrow(
    'Create failed (HTTP 400)',
  );
});
