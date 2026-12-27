import { test, expect } from '@playwright/test';
function report(
  expected: number,
  passed: number,
  failed: number,
  skipped: number,
  criticalOpen: number,
) {
  const valid =
    [expected, passed, failed, skipped, criticalOpen].every(
      (n) => Number.isSafeInteger(n) && n >= 0,
    ) &&
    expected > 0 &&
    passed + failed + skipped === expected;
  return {
    expected,
    passed,
    failed,
    skipped,
    criticalOpen,
    decision: valid && passed === expected && criticalOpen === 0 ? 'GO' : 'NO-GO',
  };
}
test('release decision requires complete evidence', () => {
  expect(report(10, 10, 0, 0, 0).decision).toBe('GO');
  expect(report(10, 9, 1, 0, 0).decision).toBe('NO-GO');
  expect(report(10, 9, 0, 0, 0).decision).toBe('NO-GO');
  expect(report(10, 10, 0, 0, 1).decision).toBe('NO-GO');
});
