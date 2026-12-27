// Lecture 502: Evaluation dataset leakage guard. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const normalize = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
function leakage(train, evaluation) {
  const text = new Set(train.map((r) => normalize(r.text))),
    groups = new Set(train.map((r) => r.lineage));
  return evaluation.flatMap((r) => {
    const reasons = [];
    if (text.has(normalize(r.text))) reasons.push('text');
    if (groups.has(r.lineage)) reasons.push('lineage');
    return reasons.length ? [{ id: r.id, reasons }] : [];
  });
}
const train = [{ id: 't1', text: 'Refund time', lineage: 'order-1' }];
test('exact normalized duplicates and common origin are distinct', () =>
  assert.deepEqual(
    leakage(train, [
      { id: 'e1', text: ' refund  TIME ', lineage: 'order-2' },
      { id: 'e2', text: 'Return deadline', lineage: 'order-1' },
    ]),
    [
      { id: 'e1', reasons: ['text'] },
      { id: 'e2', reasons: ['lineage'] },
    ],
  ));
test('disjoint reviewed split passes', () =>
  assert.deepEqual(
    leakage(train, [{ id: 'e3', text: 'Delivery address', lineage: 'order-3' }]),
    [],
  ));
