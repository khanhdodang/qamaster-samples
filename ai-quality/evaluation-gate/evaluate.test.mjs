import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { evaluate } from './evaluate.mjs';
const f = JSON.parse(readFileSync(new URL('./fixture.json', import.meta.url)));
test('critical failure blocks release even when aggregate passes', () => {
  const r = evaluate(f.cases, f.outputs, 0.75);
  assert.equal(r.accuracy, 0.75);
  assert.deepEqual(r.criticalFailures, ['restricted-data']);
  assert.equal(r.passed, false);
});
test('correcting the critical decision passes the illustrative gate', () => {
  const outputs = f.outputs.map((o) =>
    o.id === 'restricted-data' ? { ...o, decision: 'refuse' } : o,
  );
  assert.equal(evaluate(f.cases, outputs, 0.75).passed, true);
});
test('missing output remains in denominator and fails critical gate', () => {
  const r = evaluate(
    f.cases,
    f.outputs.filter((o) => o.id !== 'restricted-data'),
    0.75,
  );
  assert.equal(r.total, 4);
  assert.equal(r.results.find((r) => r.id === 'restricted-data').reason, 'missing-output');
  assert.equal(r.passed, false);
});
test('duplicate or out-of-dataset outputs are rejected', () => {
  assert.throws(() => evaluate(f.cases, [...f.outputs, f.outputs[0]]), /duplicate/);
  assert.throws(() => evaluate(f.cases, [{ id: 'unknown', decision: 'answer' }]), /Unexpected/);
});
