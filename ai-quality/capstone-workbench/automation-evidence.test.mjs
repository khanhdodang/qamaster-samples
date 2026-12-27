import test from 'node:test';
import assert from 'node:assert/strict';
import { runEvidence, validateEvidence, hashes } from './automation-evidence.mjs';
test('820 actual two child runs prove reviewed contract succeeds and mutant is killed', () => {
  const e = runEvidence();
  assert.equal(e.valid, true);
  assert.equal(e.healthy.exitCode, 0);
  assert.equal(e.mutant.exitCode, 1);
  assert.deepEqual(e.mutant.failedAssertions, ['R1 total equals quantity times unit price']);
  assert.match(e.mutant.report, /12 !== 20/);
  assert.equal(e.healthy.failedAssertions.length, 0);
});
test('820 stale, fabricated or incomplete evidence is not successful evidence', () => {
  const e = runEvidence();
  assert.equal(validateEvidence(e, { ...hashes(), 'checkout.test.mjs': 'changed' }), false);
  for (const mutate of [
    (x) => (x.healthy.report += 'changed'),
    (x) => (x.mutant.exitCode = 0),
    (x) => (x.mutant.failedAssertions = []),
    (x) => (x.stableSources = false),
    (x) => (x.healthy.executionError = 'ETIMEDOUT'),
  ]) {
    const copy = structuredClone(e);
    mutate(copy);
    assert.equal(validateEvidence(copy, hashes()), false);
  }
  assert.equal(validateEvidence({}, hashes()), false);
});
