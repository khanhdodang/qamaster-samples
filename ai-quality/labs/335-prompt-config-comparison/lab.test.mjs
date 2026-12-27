// Lecture 335: Versioned prompt configuration. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const base = {
  prompt: 'p1',
  model: 'mock-m1',
  dataset: 'd1',
  cases: [
    { id: 'a', cite: true, bad: false },
    { id: 'b', cite: false, bad: true },
    { id: 'c', cite: false, bad: false },
  ],
};
const after = {
  ...base,
  prompt: 'p2',
  cases: base.cases.map((x) => ({ ...x, cite: true, bad: false })),
};
function compare(a, b) {
  const ids = (x) =>
    x.cases
      .map((r) => r.id)
      .sort()
      .join(',');
  if (
    !a.cases.length ||
    new Set(a.cases.map((r) => r.id)).size !== a.cases.length ||
    new Set(b.cases.map((r) => r.id)).size !== b.cases.length ||
    a.model !== b.model ||
    a.dataset !== b.dataset ||
    a.prompt === b.prompt ||
    ids(a) !== ids(b)
  )
    throw Error('not comparable');
  const metrics = (x) => ({
    citation: x.cases.filter((r) => r.cite).length / x.cases.length,
    unsupported: x.cases.filter((r) => r.bad).length,
  });
  const before = metrics(a),
    next = metrics(b);
  return {
    before,
    next,
    pass: next.citation >= before.citation && next.unsupported <= before.unsupported,
  };
}
test('controlled prompt change improves evidence', () =>
  assert.deepEqual(compare(base, after), {
    before: { citation: 1 / 3, unsupported: 1 },
    next: { citation: 1, unsupported: 0 },
    pass: true,
  }));
test('missing case or model change rejects comparison', () => {
  assert.throws(() => compare(base, { ...after, cases: after.cases.slice(1) }), /not comparable/);
  assert.throws(() => compare(base, { ...after, model: 'm2' }), /not comparable/);
});
