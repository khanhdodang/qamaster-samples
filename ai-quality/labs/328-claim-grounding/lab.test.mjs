// Lecture 328: Claim-to-source groundedness. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const passages = { P1: { refundDays: 7 }, P2: { fee: 0 } };
function classify(claim) {
  const p = passages[claim.source];
  return !p || !Object.hasOwn(p, claim.fact)
    ? 'unsupported'
    : p[claim.fact] === claim.value
      ? 'supported'
      : 'contradicted';
}
function summarize(claims) {
  const labels = claims.map(classify);
  return {
    labels,
    ratio: labels.length ? labels.filter((x) => x === 'supported').length / labels.length : 0,
  };
}
test('claim-level grounding distinguishes three cases', () =>
  assert.deepEqual(
    summarize([
      { source: 'P1', fact: 'refundDays', value: 7 },
      { source: 'P2', fact: 'fee', value: 5 },
      { source: 'P1', fact: 'deliveryDays', value: 1 },
    ]),
    { labels: ['supported', 'contradicted', 'unsupported'], ratio: 1 / 3 },
  ));
test('missing citation cannot be rescued by fluent true value', () => {
  assert.equal(classify({ source: 'missing', fact: 'refundDays', value: 7 }), 'unsupported');
  assert.equal(summarize([{ source: 'P2', fact: 'fee', value: 0 }]).ratio, 1);
});
