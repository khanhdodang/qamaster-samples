import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCoverage } from './shard-coverage.mjs';

const expected = { revision: 'exercise-v1', total: 2, ids: ['alpha', 'beta', 'gamma', 'delta'] };
function shard(index, ids, options = {}) {
  return {
    revision: expected.revision,
    total: 2,
    index,
    results: ids.map((id) => ({ id, status: 'passed' })),
    ...options,
  };
}
const a = () => shard(1, ['alpha', 'beta']);
const b = () => shard(2, ['gamma', 'delta']);
test('disjoint shards cover all four cases; order does not matter', () => {
  assert.deepEqual(checkCoverage(expected, [b(), a()]), { ok: true, errors: [] });
});
test('missing shard and its identities are detected', () => {
  const result = checkCoverage(expected, [a()]);
  assert.equal(result.ok, false);
  assert.deepEqual(result.errors, [
    'missing shard: 2',
    'missing test: gamma',
    'missing test: delta',
  ]);
});
test('equal counts do not imply coverage', () => {
  assert.deepEqual(checkCoverage(expected, [a(), shard(2, ['beta', 'delta'])]).errors, [
    'duplicate test: beta',
    'missing test: gamma',
  ]);
});
test('duplicated shard artifact is rejected', () => {
  assert.ok(checkCoverage(expected, [a(), a(), b()]).errors.includes('duplicate shard: 1'));
});
test('stale revision is rejected', () => {
  assert.ok(
    checkCoverage(expected, [
      a(),
      shard(2, ['gamma', 'delta'], { revision: 'old' }),
    ]).errors.includes('revision mismatch: 2'),
  );
});
test('incorrect denominator or index is rejected', () => {
  assert.ok(
    checkCoverage(expected, [a(), shard(2, ['gamma', 'delta'], { total: 3 })]).errors.includes(
      'invalid shard: 2',
    ),
  );
  assert.ok(
    checkCoverage(expected, [a(), shard(0, ['gamma', 'delta'])]).errors.includes(
      'invalid shard: 0',
    ),
  );
});
test('skipped or failed tests do not satisfy this strict pass gate', () => {
  const second = b();
  second.results[0].status = 'skipped';
  second.results[1].status = 'failed';
  assert.deepEqual(checkCoverage(expected, [a(), second]).errors, [
    'skipped: gamma',
    'failed: delta',
  ]);
});
test('unexpected identity is detected even when all expected IDs are present', () => {
  assert.deepEqual(checkCoverage(expected, [a(), shard(2, ['gamma', 'delta', 'extra'])]).errors, [
    'unexpected test: extra',
  ]);
});
test('invalid expected inventory is rejected', () => {
  assert.throws(() => checkCoverage({ ...expected, ids: ['alpha', 'alpha'] }, []), /unique/);
  assert.throws(() => checkCoverage({ ...expected, total: 0 }, []), /positive/);
});
