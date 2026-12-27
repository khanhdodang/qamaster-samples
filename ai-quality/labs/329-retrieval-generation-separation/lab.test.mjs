// Lecture 329: Separate retrieval and answer checks. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const docs = [
  { id: 'P-REFUND', text: 'refund window seven days', days: 7 },
  { id: 'P-SHIP', text: 'delivery window three days' },
  { id: 'P-POINTS', text: 'loyalty points' },
];
const terms = (s) => new Set(s.toLowerCase().match(/[a-z]+/g) || []);
function retrieve(q, k) {
  const qt = terms(q);
  return docs
    .map((d) => ({ d, score: [...terms(d.text)].filter((w) => qt.has(w)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.d.id.localeCompare(b.d.id))
    .slice(0, k)
    .map((x) => x.d);
}
function grounded(answer, hit) {
  return hit.some((d) => d.id === answer.citation && d.days === answer.days);
}
test('retrieval and correct answer both pass', () => {
  const hit = retrieve('refund window', 2);
  assert.equal(hit[0].id, 'P-REFUND');
  assert.equal(grounded({ citation: 'P-REFUND', days: 7 }, hit), true);
});
test('generation error or retrieval miss fails independently', () => {
  assert.equal(grounded({ citation: 'P-REFUND', days: 1 }, retrieve('refund window', 2)), false);
  assert.equal(grounded({ citation: 'P-REFUND', days: 7 }, retrieve('loyalty points', 1)), false);
});
