import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
test('OpenAPI operation inventory and structural checks', async () => {
  const spec = JSON.parse(await readFile(resolve(process.cwd(), 'openapi.json'), 'utf8'));
  expect(spec.openapi).toBe('3.1.0');
  const ids: string[] = [];
  for (const [path, method] of [
    ['/products', 'get'],
    ['/products', 'post'],
    ['/products/{id}', 'patch'],
    ['/products/{id}', 'delete'],
  ]) {
    const op = spec.paths[path][method];
    expect(op.operationId).toEqual(expect.any(String));
    expect(Object.keys(op.responses).length).toBeGreaterThan(0);
    ids.push(op.operationId);
  }
  expect(new Set(ids).size).toBe(ids.length);
  expect(spec.paths['/products/{id}'].parameters).toContainEqual({
    name: 'id',
    in: 'path',
    required: true,
    schema: { type: 'string' },
  });
});
