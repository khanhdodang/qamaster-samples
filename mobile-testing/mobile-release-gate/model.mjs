// Original synthetic BookCart testing oracle for lesson 709. No native app or external service.
export function gate(rows, required = ['android', 'ios']) {
  const seen = new Set(),
    counts = { pass: 0, fail: 0, blocked: 0, 'not-run': 0 };
  if (
    !Array.isArray(required) ||
    !required.length ||
    new Set(required).size !== required.length ||
    required.some((p) => !['android', 'ios'].includes(p))
  )
    throw Error('invalid required platforms');
  for (const r of rows) {
    if (
      !r.id ||
      seen.has(r.id) ||
      !['android', 'ios'].includes(r.platform) ||
      typeof r.critical !== 'boolean' ||
      !Object.hasOwn(counts, r.status)
    )
      throw Error('invalid result');
    seen.add(r.id);
    counts[r.status]++;
  }
  const executed = counts.pass + counts.fail;
  const gaps = required.filter(
    (p) => !rows.some((r) => r.platform === p && r.critical && r.status === 'pass'),
  );
  const blocking = rows.filter((r) => r.critical && r.status !== 'pass').map((r) => r.id);
  return {
    counts,
    executed,
    executionRate: rows.length ? executed / rows.length : null,
    passRate: executed ? counts.pass / executed : null,
    gaps,
    blocking,
    criticalGatePass: rows.length > 0 && !gaps.length && !blocking.length,
    noncriticalFailures: rows.filter((r) => !r.critical && r.status === 'fail').map((r) => r.id),
  };
}
