import { test, expect } from '@playwright/test';
function gate(results: {
  expected: number;
  passed: number;
  failed: number;
  skipped: number;
  flaky: number;
}) {
  return (
    Object.values(results).every((n) => Number.isSafeInteger(n) && n >= 0) &&
    results.expected > 0 &&
    results.passed === results.expected &&
    results.failed === 0 &&
    results.skipped === 0 &&
    results.flaky === 0
  );
}
test('fail closed on incomplete or unstable results', () => {
  const good = { expected: 3, passed: 3, failed: 0, skipped: 0, flaky: 0 };
  expect(gate(good)).toBe(true);
  for (const bad of [
    { ...good, passed: 2 },
    { ...good, flaky: 1 },
    { ...good, failed: 1 },
    { ...good, skipped: 1 },
    { ...good, expected: 0, passed: 0 },
  ])
    expect(gate(bad)).toBe(false);
});
