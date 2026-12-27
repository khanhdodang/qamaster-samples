// Lecture 495: RAG recall at k. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
function recall(gold, rank, k) {
  if (!Number.isInteger(k) || k <= 0) throw Error('bad k');
  const relevant = new Set(gold);
  if (!relevant.size) return null;
  return [...new Set(rank.slice(0, k))].filter((id) => relevant.has(id)).length / relevant.size;
}
function macro(rows, k) {
  const scores = rows.map((r) => recall(r.gold, r.rank, k)).filter((x) => x !== null);
  return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
}
const rows = [
  { gold: ['R1', 'R2'], rank: ['R1', 'R1', 'R2'] },
  { gold: ['S'], rank: ['D', 'S'] },
  { gold: [], rank: ['X'] },
];
test('recall counts unique relevant IDs within rank cutoff', () => {
  assert.equal(recall(rows[0].gold, rows[0].rank, 2), 0.5);
  assert.equal(macro(rows, 2), 0.75);
  assert.equal(recall(rows[0].gold, rows[0].rank, 3), 1);
});
test('empty gold and invalid k distinguished', () => {
  assert.equal(recall([], ['X'], 2), null);
  assert.throws(() => recall(['X'], ['X'], 0), /bad k/);
});
