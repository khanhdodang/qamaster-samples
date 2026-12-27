import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
test('JSON Schema validation with Ajv', () => {
  const ajv = new Ajv();
  const schema = {
    type: 'object',
    additionalProperties: false,
    required: ['id', 'name', 'price'],
    properties: {
      id: { type: 'string' },
      name: { type: 'string', minLength: 1 },
      price: { type: 'number', minimum: 0 },
    },
  };
  const validate = ajv.compile(schema);
  expect(validate({ id: '1', name: 'Apple', price: 2 })).toBe(true);
  expect(validate({ id: '1', name: 4, price: -1, extra: true })).toBe(false);
});
