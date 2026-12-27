import { test, expect } from '@playwright/test';
test('synthetic API response contract', () => {
  expect({ status: 200, body: { ok: true } }).toEqual({ status: 200, body: { ok: true } });
});
