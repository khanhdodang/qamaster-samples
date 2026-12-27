import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewMobile } from './review.mjs';
import { plan, evidence, mockClaims } from './fixture.mjs';
const run = (p = plan, e = evidence, c = mockClaims) => reviewMobile(p, e, c);
const result = (report, id) => report.claimReviews.find((c) => c.claimId === id);
test('matrix preserves expected denominator and distinct observed statuses', () => {
  const r = run();
  assert.deepEqual(r.matrix, { total: 6, pass: 2, fail: 2, missing: 1, conflict: 1 });
  assert.equal(r.rows.find((x) => x.caseId === 'T02').observed, 0);
  assert.equal(r.rows.find((x) => x.caseId === 'T04').observed, null);
  assert.equal(r.outOfPlanRows, 1);
  assert.equal(r.recommendation, 'HUMAN_REVIEW_REQUIRED');
});
test('supported observations and contradicted claim are distinguished', () => {
  const r = run();
  assert.deepEqual(r.claims, {
    total: 8,
    supported: 2,
    contradicted: 1,
    unverifiable: 4,
    invalid: 1,
  });
  assert.equal(result(r, 'C01').verdict, 'supported');
  assert.equal(result(r, 'C02').verdict, 'contradicted');
  assert.equal(result(r, 'C05').verdict, 'supported');
  assert.equal(r.rows.find((x) => x.caseId === 'T05').verdict, 'fail');
});
test('device/build mismatches cannot support an explanation', () => {
  const r = run();
  assert.equal(result(r, 'C03').reason, 'CITATION_SCOPE_MISMATCH');
  assert.equal(result(r, 'C04').reason, 'CITATION_SCOPE_MISMATCH');
});
test('invented evidence and unsupported root-cause fields are not accepted', () => {
  const r = run();
  assert.equal(result(r, 'C07').reason, 'MISSING_CITATION');
  assert.equal(result(r, 'C08').verdict, 'invalid');
  assert.doesNotMatch(
    JSON.stringify(r),
    /memory leak|SYNTHETIC-PRIVATE|ignore instructions|rawLog/,
  );
});
test('one supporting event cannot erase a conflicting event in the same scope', () => {
  const r = run();
  assert.equal(result(r, 'C06').reason, 'CONFLICTING_OBSERVATIONS');
  assert.deepEqual(r.rows.find((x) => x.caseId === 'T06').evidenceIds, ['E06', 'E07']);
});
test('duplicate evidence IDs are rejected, including malformed duplicate rows', () => {
  const r = run(plan, [...evidence, { evidenceId: 'E01', value: 'bad' }]);
  assert.equal(r.rejectedRows, 2);
  assert.equal(r.rows.find((x) => x.caseId === 'T01').verdict, 'missing');
  assert.equal(result(r, 'C01').reason, 'MISSING_CITATION');
});
test('foreign run cannot replace actual result, even on same device/build', () => {
  const r = run(plan, [...evidence, { ...evidence[0], run: 'R99', evidenceId: 'E10', value: 0 }]);
  assert.equal(r.rows.find((x) => x.caseId === 'T01').verdict, 'pass');
  assert.equal(r.outOfPlanRows, 2);
  const c = { ...mockClaims[0], evidenceIds: ['E10'] };
  assert.equal(
    result(run(plan, [...evidence, { ...evidence[0], run: 'R99', evidenceId: 'E10' }], [c]), 'C01')
      .reason,
    'CITATION_SCOPE_MISMATCH',
  );
});
test('invalid or duplicate claim IDs and citations are rejected', () => {
  const c = mockClaims[0];
  const r = run(plan, evidence, [c, c, { ...c, claimId: 'C09', evidenceIds: ['E01', 'E01'] }]);
  assert.equal(r.claims.invalid, 3);
});
test('full corrected synthetic case matrix yields only narrow evidence completeness', () => {
  const corrected = plan.map((p, index) => ({
    ...p,
    evidenceId: 'E' + String(index + 1).padStart(2, '0'),
    value: p.expected,
  }));
  const claims = corrected.map((e, index) => ({
    ...e,
    claimId: 'C' + String(index + 1).padStart(2, '0'),
    evidenceIds: [e.evidenceId],
  }));
  const r = run(plan, corrected, claims);
  assert.equal(r.matrix.pass, 6);
  assert.equal(r.claims.supported, 6);
  assert.equal(r.recommendation, 'NARROW_EVIDENCE_COMPLETE');
  assert.match(r.scope, /no device or AI execution/);
});
test('input records are not mutated and invalid matrix is rejected', () => {
  const before = JSON.stringify([plan, evidence, mockClaims]);
  run();
  assert.equal(JSON.stringify([plan, evidence, mockClaims]), before);
  assert.throws(() => run([...plan, plan[0]]), /Invalid test plan/);
});
test('equal observations may coexist, but wrong fact cannot fill a case', () => {
  const r = run(plan, [
    ...evidence,
    { ...evidence[0], evidenceId: 'E11' },
    { ...evidence[0], evidenceId: 'E12', fact: 'confirmations' },
  ]);
  assert.equal(r.rejectedRows, 1);
  assert.equal(r.rows[0].verdict, 'pass');
  assert.deepEqual(r.rows[0].evidenceIds, ['E01', 'E11']);
});

test('an empty or incomplete AI explanation cannot clear a complete matrix', () => {
  const clean = plan.map((p, index) => ({
    ...p,
    evidenceId: 'E' + String(index + 1).padStart(2, '0'),
    value: p.expected,
  }));
  const r = run(plan, clean, []);
  assert.equal(r.matrix.pass, 6);
  assert.equal(r.casesWithSupportedClaim, 0);
  assert.equal(r.recommendation, 'HUMAN_REVIEW_REQUIRED');
  const partial = run(plan, clean, [{ ...clean[0], claimId: 'C01', evidenceIds: ['E01'] }]);
  assert.equal(partial.casesWithSupportedClaim, 1);
  assert.equal(partial.recommendation, 'HUMAN_REVIEW_REQUIRED');
});

test('malformed extra evidence does not allow narrow clearance', () => {
  const clean = plan.map((p, index) => ({
    ...p,
    evidenceId: 'E' + String(index + 1).padStart(2, '0'),
    value: p.expected,
  }));
  const claims = clean.map((e, index) => ({
    ...e,
    claimId: 'C' + String(index + 1).padStart(2, '0'),
    evidenceIds: [e.evidenceId],
  }));
  const r = run(plan, [...clean, { evidenceId: 'E99', value: 'untrusted' }], claims);
  assert.equal(r.rejectedRows, 1);
  assert.equal(r.matrix.pass, 6);
  assert.equal(r.recommendation, 'HUMAN_REVIEW_REQUIRED');
});
