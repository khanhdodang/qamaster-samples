import { test, expect } from '@playwright/test';
test('consumer contract tolerates additive provider fields', async () => {
  const provider = { id: 'p1', name: 'Demo', price: 20, description: 'optional' };
  const consumerContract = { id: 'string', name: 'string', price: 'number' };
  for (const [key, type] of Object.entries(consumerContract))
    expect(typeof (provider as Record<string, unknown>)[key]).toBe(type);
  expect(Object.keys(consumerContract).every((k) => k in provider)).toBe(true);
});
