// A closed-schema oracle for the fictional classroom data. It never executes
// model output or exports raw logs. This is not general-purpose redaction.
const facts = {
  cartItems: (value) => Number.isSafeInteger(value) && value >= 0 && value <= 10,
  checkoutAvailable: (value) => typeof value === 'boolean',
  confirmations: (value) => Number.isSafeInteger(value) && value >= 0 && value <= 10,
};
const validFact = (fact, value) => Object.hasOwn(facts, fact) && facts[fact](value);
const id = (value, prefix) =>
  typeof value === 'string' && new RegExp('^' + prefix + '[0-9]{2}$').test(value);
const devices = ['ANDROID-A', 'IOS-I'];
const builds = ['B1', 'B2'];
const scenarios = ['lifecycle', 'permissions', 'offline-sync'];
const scope = (row) =>
  row &&
  id(row.run, 'R') &&
  devices.includes(row.device) &&
  builds.includes(row.build) &&
  scenarios.includes(row.scenario);
const key = (row) => [row.run, row.device, row.build, row.scenario].join('|');
const sameScope = (a, b) => key(a) === key(b);
const unique = (rows, property) => new Set(rows.map((r) => r[property])).size === rows.length;
const expectedFact = {
  lifecycle: 'cartItems',
  permissions: 'checkoutAvailable',
  'offline-sync': 'confirmations',
};

function validatePlan(plan) {
  if (
    !Array.isArray(plan) ||
    !plan.length ||
    !unique(plan.filter(Boolean), 'caseId') ||
    plan.some(
      (row) =>
        !scope(row) ||
        !id(row.caseId, 'T') ||
        row.fact !== expectedFact[row.scenario] ||
        !validFact(row.fact, row.expected),
    ) ||
    new Set(plan.map(key)).size !== plan.length
  )
    throw Error('Invalid test plan');
}
function sanitize(plan, raw) {
  if (!Array.isArray(raw)) throw Error('Invalid input evidence');
  const records = raw.filter(
    (row) =>
      scope(row) &&
      id(row.evidenceId, 'E') &&
      validFact(row.fact, row.value) &&
      row.fact === expectedFact[row.scenario],
  );
  // Any duplicate safe ID is ambiguous, even when one copy belongs to another
  // build/run; reject instead of selecting whichever arrived first.
  const counts = new Map();
  for (const row of raw)
    if (id(row?.evidenceId, 'E')) counts.set(row.evidenceId, (counts.get(row.evidenceId) || 0) + 1);
  const usable = records
    .filter((row) => counts.get(row.evidenceId) === 1)
    .map((row) => ({
      evidenceId: row.evidenceId,
      run: row.run,
      device: row.device,
      build: row.build,
      scenario: row.scenario,
      fact: row.fact,
      value: row.value,
    }));
  return {
    evidence: usable,
    rejectedRows: raw.length - usable.length,
    outOfPlanRows: usable.filter(
      (row) => !plan.some((p) => sameScope(p, row) && p.fact === row.fact),
    ).length,
  };
}
function compare(plan, evidence) {
  return plan.map((p) => {
    const same = evidence.filter((e) => sameScope(e, p) && e.fact === p.fact);
    const values = [...new Set(same.map((e) => e.value))];
    return {
      caseId: p.caseId,
      run: p.run,
      device: p.device,
      build: p.build,
      scenario: p.scenario,
      fact: p.fact,
      expected: p.expected,
      observed: values.length === 1 ? values[0] : null,
      evidenceIds: same.map((e) => e.evidenceId).sort(),
      verdict:
        values.length === 0
          ? 'missing'
          : values.length > 1
            ? 'conflict'
            : values[0] === p.expected
              ? 'pass'
              : 'fail',
    };
  });
}
export function reviewMobile(plan, rawEvidence, claims) {
  validatePlan(plan);
  if (!Array.isArray(claims)) throw Error('Invalid claims input');
  const { evidence, rejectedRows, outOfPlanRows } = sanitize(plan, rawEvidence);
  const rows = compare(plan, evidence);
  const claimCounts = new Map();
  for (const c of claims)
    if (id(c?.claimId, 'C')) claimCounts.set(c.claimId, (claimCounts.get(c.claimId) || 0) + 1);
  const claimReviews = claims.map((c, index) => {
    const result = (verdict, reason, caseId = null, evidenceIds = []) => ({
      position: index + 1,
      claimId: id(c?.claimId, 'C') ? c.claimId : null,
      caseId,
      verdict,
      reason,
      evidenceIds,
    });
    if (
      !scope(c) ||
      !id(c.claimId, 'C') ||
      claimCounts.get(c.claimId) !== 1 ||
      !validFact(c.fact, c.value) ||
      !Array.isArray(c.evidenceIds) ||
      !c.evidenceIds.length ||
      !c.evidenceIds.every((e) => id(e, 'E')) ||
      new Set(c.evidenceIds).size !== c.evidenceIds.length
    )
      return result('invalid', 'SCHEMA_OR_DUPLICATE');
    const row = rows.find((r) => sameScope(c, r) && c.fact === r.fact);
    if (!row) return result('unverifiable', 'OUTSIDE_PLANNED_CASE');
    const cited = c.evidenceIds.map((ref) => evidence.find((e) => e.evidenceId === ref));
    if (cited.some((e) => !e)) return result('unverifiable', 'MISSING_CITATION', row.caseId);
    if (cited.some((e) => !sameScope(e, c) || e.fact !== c.fact))
      return result('unverifiable', 'CITATION_SCOPE_MISMATCH', row.caseId);
    const refs = cited.map((e) => e.evidenceId).sort();
    if (row.verdict === 'conflict')
      return result('unverifiable', 'CONFLICTING_OBSERVATIONS', row.caseId, refs);
    if (row.verdict === 'missing')
      return result('unverifiable', 'NO_OBSERVATION', row.caseId, refs);
    return result(
      row.observed === c.value ? 'supported' : 'contradicted',
      row.observed === c.value ? 'OBSERVED_VALUE_MATCH' : 'OBSERVED_VALUE_MISMATCH',
      row.caseId,
      refs,
    );
  });
  const tallies = (items, types) =>
    Object.fromEntries(
      types.map((type) => [type, items.filter((row) => row.verdict === type).length]),
    );
  const casesWithSupportedClaim = rows.filter((row) =>
    claimReviews.some((c) => c.caseId === row.caseId && c.verdict === 'supported'),
  ).length;
  return {
    scope: 'Synthetic mobile evidence only; no device or AI execution',
    matrix: { total: rows.length, ...tallies(rows, ['pass', 'fail', 'missing', 'conflict']) },
    rows,
    claims: {
      total: claimReviews.length,
      ...tallies(claimReviews, ['supported', 'contradicted', 'unverifiable', 'invalid']),
    },
    claimReviews,
    rejectedRows,
    outOfPlanRows,
    casesWithSupportedClaim,
    recommendation:
      rows.some((r) => r.verdict !== 'pass') ||
      claimReviews.some((r) => r.verdict !== 'supported') ||
      casesWithSupportedClaim !== rows.length ||
      rejectedRows > 0
        ? 'HUMAN_REVIEW_REQUIRED'
        : 'NARROW_EVIDENCE_COMPLETE',
  };
}
