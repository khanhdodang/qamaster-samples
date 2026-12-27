import type { APIRequestContext } from '@playwright/test';
export type Product = { id: string; name: string };
export type CreateProduct = Product;
export class ProductApi {
  constructor(
    private base: string,
    private request: APIRequestContext,
  ) {}
  async list(): Promise<Product[]> {
    const r = await this.request.get(this.base + '/products');
    if (!r.ok()) throw Error('List failed: ' + r.status());
    return (await r.json()) as Product[];
  }
  async create(input: CreateProduct): Promise<Product> {
    const r = await this.request.post(this.base + '/products', { data: input });
    if (r.status() !== 201) throw Error('Create failed: ' + r.status());
    return (await r.json()) as Product;
  }
}
