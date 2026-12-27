import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, synthetic } from './model.mjs';
test('decides each aligned window with all target checks and no causal overclaim', () => {
  const reports = evaluate(synthetic);
  assert.equal(reports[0].passed, true);
  assert.deepEqual(reports[1].failed, ['latency', 'errors']);
  assert.equal(reports[1].hypotheses.length, 2);
  assert.deepEqual(reports[2].failed, ['latency', 'throughput']);
  assert.match(reports[2].hypotheses[0], /generator saturation/);
});
test('threshold equality passes and no data or invalid telemetry cannot pass', () => {
  assert.equal(evaluate([{ ...synthetic[0], p95Ms: 800, rps: 250, errorPct: 1 }])[0].passed, true);
  for (const rows of [
    [],
    [synthetic[0], synthetic[0]],
    [{ ...synthetic[0], errorPct: 101 }],
    [{ ...synthetic[0], rps: NaN }],
  ])
    assert.throws(() => evaluate(rows));
});
test('diagnostic signals do not replace the actual target gate', () => {
  const [report] = evaluate([{ ...synthetic[0], serviceCpuPct: 99, dbPoolWaitMs: 300 }]);
  assert.equal(report.passed, true);
  assert.equal(report.hypotheses.length, 2);
});
