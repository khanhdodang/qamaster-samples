// Lecture 330: Factuality and completeness. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
function evaluate(a) {
  const missing = [];
  const contradictions = [];
  if (a.days === undefined) missing.push('processing');
  else if (a.days !== 5 || a.unit !== 'business-days') contradictions.push('processing');
  if (a.bankCaveat !== true) missing.push('bank');
  const critical = a.guaranteedDate != null;
  return {
    missing,
    contradictions,
    critical,
    complete: missing.length === 0 && contradictions.length === 0 && !critical,
  };
}
const good = { days: 5, unit: 'business-days', bankCaveat: true };
test('both required facts pass', () => assert.equal(evaluate(good).complete, true));
test('omission, contradiction and critical claim distinguished', () => {
  assert.deepEqual(evaluate({ ...good, bankCaveat: false }).missing, ['bank']);
  assert.deepEqual(evaluate({ ...good, days: 2 }).contradictions, ['processing']);
  assert.equal(evaluate({ ...good, guaranteedDate: '2030-01-02' }).critical, true);
  assert.equal(evaluate({ ...good, guaranteedDate: '2030-01-02' }).complete, false);
});
