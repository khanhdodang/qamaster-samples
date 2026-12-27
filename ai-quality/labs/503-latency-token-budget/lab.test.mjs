// Lecture 503: Latency and token-cost budget. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const rows = [
  { ms: 100, input: 100, output: 50 },
  { ms: 300, input: 200, output: 100 },
  { ms: 1900, input: 300, output: 150 },
];
function measure(rows) {
  if (
    !rows.length ||
    rows.some((r) => ![r.ms, r.input, r.output].every((x) => Number.isFinite(x) && x >= 0))
  )
    throw Error('invalid measurements');
  const sorted = rows.map((r) => r.ms).sort((a, b) => a - b),
    p95 = sorted[Math.ceil(0.95 * sorted.length) - 1],
    cost = rows.reduce((v, r) => v + (r.input * 0.002) / 1000 + (r.output * 0.008) / 1000, 0);
  return { p95, cost, pass: p95 <= 1500 && cost <= 0.004 };
}
test('latency and token cost tracked independently', () => {
  const r = measure(rows);
  assert.equal(r.p95, 1900);
  assert.ok(Math.abs(r.cost - 0.0036) < 1e-12);
  assert.equal(r.pass, false);
  assert.equal(measure(rows.map((r) => ({ ...r, ms: 500 }))).pass, true);
});
test('empty or negative input not zero-cost success', () => {
  assert.throws(() => measure([]), /invalid/);
  assert.throws(() => measure([{ ms: -1, input: 0, output: 0 }]), /invalid/);
});
