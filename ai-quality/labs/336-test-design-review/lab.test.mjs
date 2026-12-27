// Lecture 336: AI draft test-design review. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const requirements = { AC1: 'total-correct', AC2: 'one-order' };
function review(cases) {
  const covered = new Set(),
    invalid = [];
  for (const r of cases) {
    if (requirements[r.requirement] !== r.expected || !Object.hasOwn(requirements, r.requirement)) {
      invalid.push(r.id);
      continue;
    }
    covered.add(r.requirement);
  }
  return { invalid, missing: Object.keys(requirements).filter((k) => !covered.has(k)) };
}
const draft = [
  { id: 'T1', requirement: 'AC1', expected: 'total-correct' },
  { id: 'T2', requirement: 'TAX', expected: 'tax-zero' },
];
test('invented behavior and missing coverage are independent', () =>
  assert.deepEqual(review(draft), { invalid: ['T2'], missing: ['AC2'] }));
test('reviewed duplicate-submit case completes coverage', () =>
  assert.deepEqual(review([draft[0], { id: 'T3', requirement: 'AC2', expected: 'one-order' }]), {
    invalid: [],
    missing: [],
  }));
