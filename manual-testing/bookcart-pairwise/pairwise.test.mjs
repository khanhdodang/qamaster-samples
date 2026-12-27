import test from 'node:test';
import assert from 'node:assert/strict';
import { factors, worked, combinations, audit, greedy } from './pairwise.mjs';
test('eight exhaustive combinations; worked four cover 12 pairs', () => {
  assert.equal(combinations(factors).length, 8);
  assert.deepEqual(audit(factors, worked), {
    complete: true,
    required: 12,
    covered: 12,
    missing: [],
    invalid: [],
    duplicates: [],
  });
});
test('removing one row leaves three identifiable missing pairs', () => {
  const r = audit(factors, worked.slice(0, 3));
  assert.equal(r.covered, 9);
  assert.equal(r.complete, false);
  assert.deepEqual(
    new Set(r.missing.map((p) => JSON.stringify(p))),
    new Set(
      [
        ['browser', 'Firefox', 'payment', 'Wallet'],
        ['browser', 'Firefox', 'locale', 'EN'],
        ['payment', 'Wallet', 'locale', 'EN'],
      ].map((p) => JSON.stringify(p)),
    ),
  );
});
test('duplicate rows do not improve coverage', () => {
  const r = audit(factors, [...worked.slice(0, 3), worked[0]]);
  assert.equal(r.duplicates.length, 1);
  assert.equal(r.covered, 9);
  assert.equal(r.complete, false);
});
test('constraints remove only pairs with no feasible full row', () => {
  const allowed = (r) => !(r.browser === 'Firefox' && r.payment === 'Wallet');
  assert.equal(combinations(factors, allowed).length, 6);
  const rows = greedy(factors, allowed);
  assert.equal(audit(factors, rows, allowed).required, 11);
  assert.equal(audit(factors, rows, allowed).complete, true);
  assert.equal(audit(factors, worked, allowed).invalid.length, 1);
});
test('pairwise cannot certify a known three-factor risk', () => {
  const risky = (r) => r.browser === 'Firefox' && r.payment === 'Wallet' && r.locale === 'VI';
  assert.equal(worked.some(risky), false);
  assert.equal(audit(factors, worked).complete, true);
  const additional = combinations(factors).find(risky);
  assert.equal(audit(factors, [...worked, additional]).complete, true);
  assert.equal([...worked, additional].some(risky), true);
});
test('unknown factor value and no feasible combinations fail closed', () => {
  assert.equal(audit(factors, [{ ...worked[0], locale: 'XX' }]).invalid.length, 1);
  assert.equal(audit(factors, [], () => false).complete, false);
  assert.throws(() => combinations({ x: ['a', 'a'], y: ['b'] }), /unique/);
});
