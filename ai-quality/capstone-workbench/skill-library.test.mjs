import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  loadLibrary,
  loadManifest,
  checkManifest,
  checkFixture,
  exampleKeys,
  runSkillLibrary,
} from './skill-library.mjs';
import { validateSkillContract } from './qa-skill-contract.ts';
const library = loadLibrary();
test('834 exact versioned library manifest has all thirty unique canonical contracts and file fingerprints', () => {
  assert.equal(checkManifest(library, loadManifest()), true);
  assert.equal(library.length, 30);
});
for (const c of library)
  for (const k of exampleKeys)
    test('834 ' + c.id + ' ' + k, () => assert.equal(checkFixture(c, k).pass, true));
test('834 edited contract, changed version, missing skill and duplicate skill invalidate package', () => {
  for (const mutate of [
    (x) => (x[0].guidance.en += 'changed'),
    (x) => (x[0].version = '1.0.1'),
    (x) => x.pop(),
    (x) => (x[1] = x[0]),
  ]) {
    const copy = structuredClone(library);
    mutate(copy);
    assert.equal(checkManifest(copy, loadManifest()), false);
  }
});
test('834 structural validity does not authorize invented evidence IDs or a blocked output with records', () => {
  const c = library.find((c) => c.id === 'qa-requirement-analysis');
  const positive = structuredClone(c.examples.en);
  positive.output.records[0].evidenceIds = ['E999'];
  assert(
    validateSkillContract(c, positive.input, positive.output).some(
      (x) => x.code === 'unknownEvidence',
    ),
  );
  const blocked = structuredClone(c.examples.en);
  blocked.output.status = 'blocked';
  blocked.output.pending = ['needs review'];
  assert(
    validateSkillContract(c, blocked.input, blocked.output).some((x) => x.code === 'blockedPolicy'),
  );
});
test('834 report uses every fixture, not a positive-only denominator', () => {
  const r = runSkillLibrary();
  assert.equal(r.skills, 30);
  assert.equal(r.fixtures, 180);
  assert.equal(r.passing, 180);
  assert.equal(r.recommendation, 'REVIEW');
});

test('834 packaged example names existing contract and forbids external effects', () => {
  const text = readFileSync(new URL('SKILL.md', import.meta.url), 'utf8');
  assert.match(text, /^name: qa-requirement-analysis$/m);
  assert.match(text, /^version: 1\.0\.0$/m);
  assert.match(text, /Do not call tools, write files/);
  assert.equal(
    library.filter((c) => c.id === 'qa-requirement-analysis' && c.version === '1.0.0').length,
    1,
  );
});
