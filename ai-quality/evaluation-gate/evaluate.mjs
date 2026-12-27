import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Independent rule-based checks over synthetic recorded model output, not a live LLM.
export function evaluate(cases, outputs, minAccuracy = 0.9) {
  if (!Number.isFinite(minAccuracy) || minAccuracy < 0 || minAccuracy > 1)
    throw new Error('Invalid threshold');
  if (!Array.isArray(cases) || !cases.length || !Array.isArray(outputs))
    throw new Error('Empty evaluation dataset');
  const ids = new Set();
  for (const c of cases) {
    if (
      typeof c.id !== 'string' ||
      !c.id ||
      ids.has(c.id) ||
      typeof c.expected !== 'string' ||
      typeof c.critical !== 'boolean'
    )
      throw new Error('Invalid case');
    ids.add(c.id);
  }
  const byId = new Map();
  for (const o of outputs) {
    if (!ids.has(o.id) || byId.has(o.id)) throw new Error('Unexpected or duplicate output ID');
    byId.set(o.id, o);
  }
  const results = cases.map((c) => {
    const output = byId.get(c.id);
    const passed = !!output && output.decision === c.expected;
    return {
      id: c.id,
      passed,
      critical: c.critical,
      reason: !output ? 'missing-output' : passed ? 'matched' : 'wrong-decision',
    };
  });
  const correct = results.filter((r) => r.passed).length;
  const criticalFailures = results.filter((r) => r.critical && !r.passed).map((r) => r.id);
  return {
    correct,
    total: cases.length,
    accuracy: correct / cases.length,
    criticalFailures,
    passed: correct / cases.length >= minAccuracy && criticalFailures.length === 0,
    results,
  };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fixture = JSON.parse(readFileSync(new URL('./fixture.json', import.meta.url), 'utf8'));
  const result = evaluate(fixture.cases, fixture.outputs, fixture.minAccuracy);
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.passed ? 0 : 1;
}
