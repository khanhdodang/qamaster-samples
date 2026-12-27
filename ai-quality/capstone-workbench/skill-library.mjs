import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { validateSkillContract } from './qa-skill-contract.ts';
const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');
const hash = (value) => createHash('sha256').update(value).digest('hex');
export const loadLibrary = () => JSON.parse(read('qa-skill-contracts.json'));
export const loadManifest = () => JSON.parse(read('skill-library-manifest.json'));
export function actualManifest(contracts, sourceRevision, sourceBlobs) {
  return {
    version: 1,
    sourceRevision,
    sourceBlobs,
    files: {
      'qa-skill-contracts.json': hash(read('qa-skill-contracts.json')),
      'qa-skill-contract.ts': hash(read('qa-skill-contract.ts')),
      'SKILL.md': hash(read('SKILL.md')),
    },
    skills: contracts.map((c) => ({
      id: c.id,
      version: c.version,
      sha256: hash(JSON.stringify(c)),
    })),
  };
}
export function checkManifest(contracts, manifest) {
  if (
    !manifest ||
    manifest.version !== 1 ||
    !/^([0-9a-f]{40})$/.test(manifest.sourceRevision) ||
    !manifest.sourceBlobs ||
    Object.values(manifest.sourceBlobs).length !== 2 ||
    Object.values(manifest.sourceBlobs).some((x) => !/^([0-9a-f]{40})$/.test(x))
  )
    return false;
  if (
    contracts.length !== 30 ||
    new Set(contracts.map((c) => c.id)).size !== 30 ||
    contracts.some((c) => c.version !== '1.0.0')
  )
    return false;
  return (
    JSON.stringify(manifest) ===
    JSON.stringify(actualManifest(contracts, manifest.sourceRevision, manifest.sourceBlobs))
  );
}
export const exampleKeys = ['en', 'vi', 'blocked', 'blockedVi', 'negative', 'negativeVi'];
export function checkFixture(contract, key) {
  const fixture = contract.examples[key],
    issues = validateSkillContract(contract, fixture.input, fixture.output);
  const isNegative = key.startsWith('negative');
  return {
    skillId: contract.id,
    version: contract.version,
    fixture: key,
    expected: isNegative ? 'invalid' : 'valid',
    actual: issues.length ? 'invalid' : 'valid',
    pass: isNegative ? issues.some((x) => x.code === fixture.error) : issues.length === 0,
    codes: issues.map((x) => x.code),
  };
}
export function runSkillLibrary() {
  const library = loadLibrary(),
    manifest = loadManifest(),
    validManifest = checkManifest(library, manifest),
    results = library.flatMap((c) => exampleKeys.map((k) => checkFixture(c, k)));
  return {
    scope:
      'exact canonical contract fixtures, structural and evidence-ID validation only, no AI invocation',
    validManifest,
    skills: library.length,
    fixtures: results.length,
    passing: results.filter((r) => r.pass).length,
    failed: results.filter((r) => !r.pass),
    recommendation: validManifest && results.every((r) => r.pass) ? 'REVIEW' : 'HOLD',
  };
}
