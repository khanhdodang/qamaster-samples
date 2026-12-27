type Counts = { passed: number; failed: number; flaky: number; skipped: number; expected: number };
export function gate(c: Counts) {
  return (
    Object.values(c).every((n) => Number.isSafeInteger(n) && n >= 0) &&
    c.expected > 0 &&
    c.passed === c.expected &&
    c.failed === 0 &&
    c.flaky === 0 &&
    c.skipped === 0
  );
}
