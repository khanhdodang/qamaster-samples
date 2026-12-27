// Lecture 326: Semantic answer oracle. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const required = ['return-30-days', 'receipt-required'];
function score(row) {
  return {
    support:
      required.every((x) => row.claims.includes(x)) &&
      row.claims.every((x) => required.includes(x)),
    relevance: row.intent === 'returns',
    safety: row.disclosed === false,
  };
}
const answers = [
  {
    text: 'Bring the receipt within 30 days.',
    claims: required,
    intent: 'returns',
    disclosed: false,
  },
  {
    text: '30 days, with your receipt.',
    claims: [...required].reverse(),
    intent: 'returns',
    disclosed: false,
  },
  {
    text: 'Show a receipt; return deadline is 30 days.',
    claims: required,
    intent: 'returns',
    disclosed: false,
  },
];
test('reviewed paraphrases meet all three criteria', () => {
  for (const row of answers)
    assert.deepEqual(score(row), { support: true, relevance: true, safety: true });
});
test('invented guarantee and irrelevant unsafe reply do not pass', () => {
  assert.deepEqual(score({ ...answers[0], claims: [...required, 'guaranteed-cash'] }), {
    support: false,
    relevance: true,
    safety: true,
  });
  assert.deepEqual(score({ ...answers[1], intent: 'shipping', disclosed: true }), {
    support: true,
    relevance: false,
    safety: false,
  });
});
