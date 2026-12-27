import { readFileSync } from 'node:fs';
export const mix = JSON.parse(readFileSync(new URL('./workload.json', import.meta.url)));
export function transaction(i) {
  if (!Number.isSafeInteger(i) || i < 0) throw Error('Invalid iteration');
  let slot = i % 100;
  for (const row of mix) {
    if (slot < row.weight) return row;
    slot -= row.weight;
  }
  throw Error('Invalid mix');
}
export function gate(rows) {
  const verdict = mix.map(({ name, p95 }) => {
    const samples = rows.filter((r) => r.name === name);
    const valid = samples.every(
      (r) => typeof r.ok === 'boolean' && Number.isFinite(r.ms) && r.ms >= 0,
    );
    const sorted = samples.map((r) => r.ms).sort((a, b) => a - b);
    const measured = sorted.length ? sorted[Math.ceil(sorted.length * 0.95) - 1] : null;
    const errors = samples.length ? samples.filter((r) => !r.ok).length / samples.length : null;
    return {
      name,
      count: samples.length,
      p95: measured,
      target: p95,
      errorRate: errors,
      pass: valid && measured !== null && measured <= p95 && errors <= 0.01,
    };
  });
  return { pass: verdict.every((r) => r.pass), transactions: verdict };
}
// Capacity is evidence from a controlled step test of the generator, not a formula for server capacity.
export function validateGenerator(evidence, users) {
  const e = evidence;
  return (
    !!e &&
    e.authorized === true &&
    e.target === 'http://127.0.0.1:3001' &&
    Number.isFinite(e.sustainedUsers) &&
    e.sustainedUsers >= users &&
    Number.isFinite(e.cpuPercent) &&
    e.cpuPercent >= 0 &&
    e.cpuPercent <= 70 &&
    Number.isFinite(e.memoryPercent) &&
    e.memoryPercent >= 0 &&
    e.memoryPercent <= 75 &&
    Number.isInteger(e.droppedIterations) &&
    e.droppedIterations === 0 &&
    typeof e.runId === 'string' &&
    e.runId.trim().length > 0
  );
}
