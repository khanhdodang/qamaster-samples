// metrics: { "http_req_duration{transaction:checkout}": { p95: 1200 }, ... }
// rules: [{ metric, stat, op: '<' | '<=', value }]
export function evaluateThresholds(metrics, rules) {
  const failures = [];
  for (const rule of rules) {
    if (!['<', '<='].includes(rule.op)) throw new Error(`unsupported operator ${rule.op}`);
    const row = metrics[rule.metric];
    const actual = row ? row[rule.stat] : undefined;
    if (typeof actual !== 'number') {
      failures.push({ metric: rule.metric, reason: 'missing' });
      continue;
    }
    const ok = rule.op === '<' ? actual < rule.value : actual <= rule.value;
    if (!ok) failures.push({ metric: rule.metric, reason: 'exceeded', actual, limit: rule.value });
  }
  return { pass: failures.length === 0, failures };
}
