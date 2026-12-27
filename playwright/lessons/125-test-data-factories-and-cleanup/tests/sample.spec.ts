import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
const makeRecord = (name: string) => ({ id: randomUUID(), name });
test('unique synthetic records and targeted cleanup', () => {
  const records = new Map<string, ReturnType<typeof makeRecord>>();
  const a = makeRecord('Demo'),
    b = makeRecord('Demo');
  try {
    records.set(a.id, a);
    records.set(b.id, b);
    expect(a.id).not.toBe(b.id);
    expect(records.size).toBe(2);
  } finally {
    records.delete(a.id);
    records.delete(b.id);
  }
  expect(records.size).toBe(0);
});
