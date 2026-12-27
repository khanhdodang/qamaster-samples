import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir = dirname(fileURLToPath(import.meta.url)),
  file = 'checkout.test.mjs',
  target = 'checkout-target.mjs';
export const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
export function hashes() {
  return {
    [file]: sha(readFileSync(join(dir, file))),
    [target]: sha(readFileSync(join(dir, target))),
  };
}
const command = ['node', '--test', '--test-reporter=tap', file];
function run(mode) {
  const timeUtc = new Date().toISOString(),
    invoking = [process.execPath, ...command.slice(1)];
  // Fixed, reviewed test file only. No model-supplied command or arbitrary source.
  const r = spawnSync(invoking[0], invoking.slice(1), {
    cwd: dir,
    env: { CAPSTONE_FIXTURE_MODE: mode },
    encoding: 'utf8',
    timeout: 10000,
    maxBuffer: 1024 * 1024,
  });
  const report = r.stdout ?? '',
    stderr = r.stderr ?? '';
  const failedAssertions = [...report.matchAll(/^not ok \d+ - (.+)$/gm)].map((m) => m[1]);
  return {
    mode,
    timeUtc,
    command,
    fixtureEnvironment: { CAPSTONE_FIXTURE_MODE: mode },
    exitCode: r.status,
    signal: r.signal ?? null,
    executionError: r.error?.code ?? null,
    report,
    reportSha256: sha(report),
    stderr,
    failedAssertions,
  };
}
export function runEvidence() {
  const before = hashes(),
    healthy = run('healthy'),
    mutant = run('mutant'),
    after = hashes();
  const record = {
    scope:
      'local reviewed synthetic API tests; recorded mock AI draft, no live AI or external endpoint',
    nodeVersion: process.version,
    hashes: before,
    stableSources: JSON.stringify(before) === JSON.stringify(after),
    healthy,
    mutant,
  };
  return { ...record, valid: validateEvidence(record, after) };
}
export function validateEvidence(record, currentHashes) {
  if (
    !record ||
    record.stableSources !== true ||
    JSON.stringify(record.hashes) !== JSON.stringify(currentHashes)
  )
    return false;
  for (const [kind, exit] of [
    ['healthy', 0],
    ['mutant', 1],
  ]) {
    const run = record[kind];
    if (
      !run ||
      run.mode !== kind ||
      JSON.stringify(run.command) !== JSON.stringify(command) ||
      run.fixtureEnvironment?.CAPSTONE_FIXTURE_MODE !== kind ||
      !Number.isFinite(Date.parse(run.timeUtc)) ||
      run.exitCode !== exit ||
      run.signal ||
      run.executionError ||
      typeof run.report !== 'string' ||
      run.reportSha256 !== sha(run.report)
    )
      return false;
    if (!/^# tests 2$/m.test(run.report)) return false;
    const actual = [...run.report.matchAll(/^not ok \d+ - (.+)$/gm)].map((m) => m[1]);
    if (JSON.stringify(actual) !== JSON.stringify(run.failedAssertions)) return false;
    if (kind === 'healthy' && (actual.length !== 0 || !/^# pass 2$/m.test(run.report)))
      return false;
    if (
      kind === 'mutant' &&
      (!/^# pass 1$/m.test(run.report) ||
        !/^# fail 1$/m.test(run.report) ||
        actual.length !== 1 ||
        actual[0] !== 'R1 total equals quantity times unit price')
    )
      return false;
  }
  return true;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const record = runEvidence();
  console.log(JSON.stringify(record, null, 2));
  process.exitCode = record.valid ? 0 : 1;
}
