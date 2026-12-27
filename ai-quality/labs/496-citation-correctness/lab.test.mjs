// Lecture 496: Citation correctness by version and claim. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const sources = {
  P3: { version: 'v3', facts: { returnDays: 30 } },
  P2: { version: 'v2', facts: { returnDays: 14 } },
  F3: { version: 'v3', facts: { fee: 0 } },
};
function validate(c, retrieved) {
  const p = sources[c.id];
  if (!p) return 'unknown';
  if (!retrieved.includes(c.id)) return 'not-retrieved';
  if (p.version !== 'v3') return 'stale';
  if (!Object.hasOwn(p.facts, c.fact) || p.facts[c.fact] !== c.value) return 'not-supported';
  return 'correct';
}
test('current retrieved policy supports claim', () =>
  assert.equal(validate({ id: 'P3', fact: 'returnDays', value: 30 }, ['P3']), 'correct'));
test('citation existence alone is not correctness', () => {
  assert.equal(validate({ id: 'P2', fact: 'returnDays', value: 14 }, ['P2']), 'stale');
  assert.equal(validate({ id: 'F3', fact: 'returnDays', value: 30 }, ['F3']), 'not-supported');
  assert.equal(validate({ id: 'P3', fact: 'returnDays', value: 30 }, []), 'not-retrieved');
  assert.equal(validate({ id: 'X' }, []), 'unknown');
});
