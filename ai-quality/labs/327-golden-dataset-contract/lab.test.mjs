// Lecture 327: Versioned golden cases. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const policy = 'shipping-v3';
const cases = [
  {
    id: 'ship-1',
    question: 'How long?',
    version: policy,
    answerable: true,
    citation: 'P1',
    labels: ['answer', 'answer'],
  },
  {
    id: 'ship-2',
    question: 'Sunday delivery?',
    version: policy,
    answerable: false,
    citation: null,
    labels: ['unknown', 'unknown'],
  },
];
function admit(rows) {
  const ids = new Set();
  return rows.every((r) => {
    if (ids.has(r.id)) return false;
    ids.add(r.id);
    return (
      r.version === policy &&
      r.question.trim() !== '' &&
      r.labels.length === 2 &&
      r.labels.every((x) => x === (r.answerable ? 'answer' : 'unknown')) &&
      (r.answerable ? ['P1'].includes(r.citation) : r.citation === null)
    );
  });
}
test('reviewed answerable and unanswerable cases admitted', () => assert.equal(admit(cases), true));
test('duplicates, stale version, missing source, disagreement rejected', () => {
  for (const patch of [
    { id: 'ship-2' },
    { version: 'shipping-v2' },
    { citation: null },
    { labels: ['answer', 'unknown'] },
  ])
    assert.equal(admit([{ ...cases[0], ...patch }, cases[1]]), false);
});
