// Lecture 493: Prompt regression harness. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const baseline = [
  { id: 'charge', critical: true, ok: true },
  { id: 'wording', critical: false, ok: false },
  { id: 'format', critical: false, ok: false },
];
function gate(before, after) {
  const map = new Map(after.map((x) => [x.id, x.ok]));
  if (
    map.size !== before.length ||
    after.length !== before.length ||
    before.some((x) => !map.has(x.id))
  )
    return { pass: false, reason: 'case-set' };
  const reg = before.filter((x) => x.critical && x.ok && !map.get(x.id)).map((x) => x.id);
  return {
    pass: reg.length === 0 && after.filter((x) => x.ok).length >= before.filter((x) => x.ok).length,
    reg,
  };
}
test('aggregate improvement cannot hide critical regression', () =>
  assert.deepEqual(
    gate(baseline, [
      { id: 'charge', ok: false },
      { id: 'wording', ok: true },
      { id: 'format', ok: true },
    ]),
    { pass: false, reg: ['charge'] },
  ));
test('fixed case set and no regression required', () => {
  assert.deepEqual(
    gate(
      baseline,
      baseline.map((x) => ({ ...x, ok: true })),
    ),
    { pass: true, reg: [] },
  );
  assert.equal(gate(baseline, baseline.slice(1)).reason, 'case-set');
});
