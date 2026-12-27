import { decide } from './gate.mjs';
import { fixture, classroomApproval } from './fixture.mjs';

const [mode = 'pass', flag, reviewHash, ...extra] = process.argv.slice(2);
if (
  !['pass', 'critical', 'regression', 'missing', 'stale'].includes(mode) ||
  (flag !== undefined && (flag !== '--approve' || !reviewHash || extra.length))
) {
  console.error(
    'Usage: node run.mjs pass|critical|regression|missing|stale [--approve <reviewHash>]',
  );
  process.exitCode = 2;
} else {
  const input = fixture(mode === 'stale' ? 'pass' : mode);
  if (mode === 'stale')
    input.candidate.manifest = { ...input.candidate.manifest, model: 'mock-support-v3' };
  if (flag === '--approve') input.approval = classroomApproval(reviewHash);
  const report = decide(input);
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.pass ? 0 : 1;
}
