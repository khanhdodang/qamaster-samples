// Lecture 337: Evidence-backed structured severity. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const impact = { E1: 'major', E2: 'minor' };
function validate(raw) {
  let o;
  try {
    o = JSON.parse(raw);
  } catch {
    return 'parse';
  }
  if (
    !o ||
    Array.isArray(o) ||
    Object.keys(o).sort().join(',') !== 'evidence,rationale,severity' ||
    !['critical', 'major', 'minor'].includes(o.severity) ||
    !Array.isArray(o.evidence) ||
    !o.evidence.length ||
    o.evidence.some((x) => typeof x !== 'string') ||
    typeof o.rationale !== 'string' ||
    !o.rationale.trim()
  )
    return 'schema';
  if (
    o.evidence.some((id) => !Object.hasOwn(impact, id)) ||
    !o.evidence.some((id) => impact[id] === o.severity)
  )
    return 'unsupported';
  return 'accepted';
}
const good = { severity: 'major', evidence: ['E1'], rationale: 'Checkout blocked in fixture' };
test('valid report grounded to evidence', () =>
  assert.equal(validate(JSON.stringify(good)), 'accepted'));
test('schema and semantic failures differ', () => {
  assert.equal(validate('{'), 'parse');
  assert.equal(validate(JSON.stringify({ ...good, evidence: [] })), 'schema');
  assert.equal(validate(JSON.stringify({ ...good, severity: 'critical' })), 'unsupported');
});
