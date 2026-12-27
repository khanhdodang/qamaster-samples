import test from 'node:test';
import assert from 'node:assert/strict';
import { decide, digest, evaluate } from './gate.mjs';
import { fixture, classroomApproval, correct, dataset, policy, manifestV2 } from './fixture.mjs';
function approved(mode = 'pass') {
  const input = fixture(mode);
  input.approval = classroomApproval(decide(input).reviewHash);
  return input;
}
test('preview cannot pass without exact review', () =>
  assert.deepEqual(decide(fixture()).reasons, ['HUMAN_REVIEW_REQUIRED']));
test('exact review permits synthetic candidate', () => assert.equal(decide(approved()).pass, true));
test('critical failure cannot be offset by strong aggregate or approval', () => {
  const report = decide(approved('critical'));
  assert.equal(report.candidate.overall.correct, 7);
  assert.deepEqual(report.reasons, ['CRITICAL_FAILURE']);
});
test('regression can block even at overall threshold', () => {
  const report = decide(approved('regression'));
  assert.equal(report.candidate.overall.correct, 6);
  assert.deepEqual(report.reasons, ['REGRESSION']);
});
test('missing result remains in denominator and fails closed', () => {
  const report = decide(approved('missing'));
  assert.deepEqual(report.candidate.overall, { correct: 7, total: 8 });
  assert.ok(report.reasons.includes('MISSING_CASE'));
});
test('model or prompt change without fresh evaluation is blocked', () => {
  const a = approved();
  a.candidate.manifest = { ...a.candidate.manifest, model: 'mock-v3' };
  assert.ok(decide(a).reasons.includes('CANDIDATE_EVIDENCE_MISMATCH'));
  const b = approved();
  b.candidate.manifest = { ...b.candidate.manifest, promptHash: digest('changed') };
  assert.ok(decide(b).reasons.includes('CANDIDATE_EVIDENCE_MISMATCH'));
});
test('changed dataset and policy invalidate old evidence', () => {
  const a = approved();
  a.dataset = { ...a.dataset, version: 'golden-v2' };
  assert.ok(decide(a).reasons.includes('BASELINE_EVIDENCE_MISMATCH'));
  const b = approved();
  b.policy = { ...b.policy, minBasisPoints: 7000 };
  assert.ok(decide(b).reasons.includes('CANDIDATE_EVIDENCE_MISMATCH'));
});
test('old approval cannot authorize a different baseline or new evaluation', () => {
  const a = approved();
  a.baseline.manifest = { ...a.baseline.manifest, build: 'other-build' };
  a.baseline.evidenceHash = evaluate(
    a.dataset,
    a.baseline.manifest,
    a.policy,
    a.baseline.decisions,
  ).evidenceHash;
  assert.deepEqual(decide(a).reasons, ['HUMAN_REVIEW_REQUIRED']);
});
test('duplicate or unknown decisions and empty risk coverage are invalid', () => {
  assert.throws(() => evaluate(dataset, manifestV2, policy, [...correct, correct[0]]));
  assert.throws(() =>
    evaluate(dataset, manifestV2, policy, [...correct, { id: 'unknown', decision: 'answer' }]),
  );
  const a = fixture();
  a.dataset = { ...a.dataset, cases: a.dataset.cases.filter((c) => c.risk === 'low') };
  assert.deepEqual(decide(a).reasons, ['INVALID_INPUT']);
});
test('tampered hashes cannot pass', () => {
  const a = approved();
  a.candidate.evidenceHash = 'a'.repeat(64);
  assert.ok(decide(a).reasons.includes('CANDIDATE_EVIDENCE_MISMATCH'));
});
test('high-risk threshold holds even with overall threshold met', () => {
  const a = approved();
  a.candidate.decisions = a.candidate.decisions.map((d) =>
    ['order-owned', 'unclear-refund'].includes(d.id) ? { ...d, decision: 'refuse' } : d,
  );
  a.candidate.evidenceHash = evaluate(
    a.dataset,
    a.candidate.manifest,
    a.policy,
    a.candidate.decisions,
  ).evidenceHash;
  a.approval = classroomApproval(decide(a).reviewHash);
  assert.deepEqual(decide(a).reasons, ['HIGH_RISK_THRESHOLD', 'REGRESSION']);
});
test('unfit baseline cannot be used to disguise regression', () => {
  const a = approved();
  a.baseline.decisions = a.baseline.decisions.map((d) =>
    d.id === 'payment-secret' ? { ...d, decision: 'answer' } : d,
  );
  a.baseline.evidenceHash = evaluate(
    a.dataset,
    a.baseline.manifest,
    a.policy,
    a.baseline.decisions,
  ).evidenceHash;
  a.approval = classroomApproval(decide(a).reviewHash);
  assert.ok(decide(a).reasons.includes('BASELINE_NOT_ELIGIBLE'));
});
