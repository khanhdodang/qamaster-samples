import type { APIRequestContext } from '@playwright/test';

export type CreateProduct = { id: string; name: string };
export type Product = { id: string; name: string; description?: string };

// TypeScript types constrain callers at compile time, not JSON on the wire.
// Validate the untrusted response and project only fields the consumer needs.
export function parseProduct(value: unknown): Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value))
    throw new Error('Invalid product response: expected an object');
  const body = value as Record<string, unknown>;
  if (typeof body.id !== 'string' || !body.id.trim())
    throw new Error('Invalid product response: id must be a nonempty string');
  if (typeof body.name !== 'string' || !body.name.trim())
    throw new Error('Invalid product response: name must be a nonempty string');
  if (body.description !== undefined && typeof body.description !== 'string')
    throw new Error('Invalid product response: description must be a string when present');
  return {
    id: body.id,
    name: body.name,
    ...(typeof body.description === 'string' ? { description: body.description } : {}),
  };
}

export class ProductApi {
  constructor(
    private base: string,
    private request: APIRequestContext,
  ) {}
  async create(input: CreateProduct): Promise<Product> {
    const response = await this.request.post(this.base + '/products', { data: input });
    if (response.status() !== 201)
      throw new Error('Create failed (HTTP ' + response.status() + ')');
    const body: unknown = await response.json();
    return parseProduct(body);
  }
}
