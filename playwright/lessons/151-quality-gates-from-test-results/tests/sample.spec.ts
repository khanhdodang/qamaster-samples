import { test, expect } from '@playwright/test';
import { gate } from '../gate';
test('reject failed, flaky, empty and incomplete runs', () => {
  expect(gate({ passed: 4, failed: 0, flaky: 0, skipped: 0, expected: 4 })).toBe(true);
  for (const counts of [
    { passed: 3, failed: 1, flaky: 0, skipped: 0, expected: 4 },
    { passed: 3, failed: 0, flaky: 1, skipped: 0, expected: 4 },
    { passed: 0, failed: 0, flaky: 0, skipped: 0, expected: 0 },
    { passed: 3, failed: 0, flaky: 0, skipped: 1, expected: 4 },
  ])
    expect(gate(counts)).toBe(false);
});
