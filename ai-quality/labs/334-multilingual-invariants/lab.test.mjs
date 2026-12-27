// Lecture 334: Multilingual output invariants. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const en = {
  lang: 'en',
  text: 'Return BookNest X7 within 30 days.',
  product: 'X7',
  facts: ['return-30', 'receipt'],
  decision: 'allow',
};
function same(a, b) {
  return (
    a.product === b.product &&
    a.decision === b.decision &&
    new Set(a.facts).size === new Set(b.facts).size &&
    a.facts.every((x) => b.facts.includes(x))
  );
}
const vi = {
  ...en,
  lang: 'vi',
  text: 'Trả BookNest X7 trong 30 ngày, có biên nhận.',
  facts: ['receipt', 'return-30'],
};
test('translated and mixed text can preserve the same invariants', () =>
  assert.equal(same(en, vi), true));
test('facts, identifier and refusal are separate safety checks', () => {
  assert.equal(same(en, { ...vi, facts: ['return-3', 'receipt'] }), false);
  assert.equal(same(en, { ...vi, product: 'X8' }), false);
  assert.equal(same({ ...en, decision: 'refuse' }, { ...vi, decision: 'allow' }), false);
});
