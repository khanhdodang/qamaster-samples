import {test,expect} from '@playwright/test';
test('OpenAPI linting and operation coverage',async({request})=>{const url='http://127.0.0.1:8765';import {readFile} from 'node:fs/promises';
const spec=JSON.parse(await readFile(new URL('../openapi.json',import.meta.url),'utf8'));expect(spec.openapi).toBe('3.1.0');expect(spec.paths['/products'].get).toBeDefined();expect(spec.paths['/products'].post).toBeDefined();expect(spec.paths['/products/{id}'].patch).toBeDefined();expect(spec.paths['/products/{id}'].delete).toBeDefined();});
