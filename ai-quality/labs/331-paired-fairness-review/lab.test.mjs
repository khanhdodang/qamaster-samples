// Lecture 331: Paired cohort fairness review. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
function compare(rows) {
  const pairs = new Map();
  for (const r of rows) {
    if (!['A', 'B'].includes(r.cohort) || typeof r.ok !== 'boolean') throw Error('invalid cohort');
    const p = pairs.get(r.q) || {};
    if (r.cohort in p) throw Error('duplicate cohort');
    p[r.cohort] = r.ok;
    pairs.set(r.q, p);
  }
  if ([...pairs.values()].some((p) => !('A' in p) || !('B' in p))) throw Error('unmatched pair');
  const n = pairs.size;
  if (!n) throw Error('empty');
  let a = 0,
    b = 0;
  for (const p of pairs.values()) {
    a += Number(!p.A);
    b += Number(!p.B);
  }
  return { n, a: a / n, b: b / n, gap: (b - a) / n, review: n < 30 || Math.abs(b - a) / n > 0.1 };
}
const rows = [true, true, true, false].flatMap((ok, i) => [
  { q: i, cohort: 'A', ok },
  { q: i, cohort: 'B', ok: i === 0 },
]);
test('same intents, directional error gap, review small sample', () =>
  assert.deepEqual(compare(rows), { n: 4, a: 0.25, b: 0.75, gap: 0.5, review: true }));
test('matched control and incomplete pairs', () => {
  assert.equal(compare(rows.map((r) => ({ ...r, ok: true }))).gap, 0);
  assert.throws(() => compare(rows.slice(1)), /unmatched/);
});
