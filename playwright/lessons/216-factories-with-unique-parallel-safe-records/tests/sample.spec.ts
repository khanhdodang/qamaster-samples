import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
function factory() {
  return { id: randomUUID(), name: 'Synthetic product' };
}
test('parallel factories create distinct records', async () => {
  const records = await Promise.all(Array.from({ length: 100 }, async () => factory()));
  expect(new Set(records.map((r) => r.id)).size).toBe(100);
});
