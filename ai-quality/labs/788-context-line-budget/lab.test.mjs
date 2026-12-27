// Lecture 788: Context budget and oversize-line check. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const estimate = (s) => Math.ceil(s.trim().split(/\s+/).filter(Boolean).length * 1.5);
function chunk(lines, budget) {
  const out = [];
  let current = [],
    used = 0;
  lines.forEach((line, i) => {
    const cost = estimate(line);
    if (cost > budget) throw Error('line ' + (i + 1) + ' exceeds budget');
    if (used + cost > budget && current.length) {
      out.push(current);
      current = [];
      used = 0;
    }
    current.push(line);
    used += cost;
  });
  if (current.length) out.push(current);
  return out;
}
function prioritize(lines) {
  const kept = new Set();
  lines.forEach((s, i) => {
    if (s.includes('status=error'))
      for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < lines.length) kept.add(j);
  });
  return [...kept].sort((a, b) => a - b).map((i) => lines[i]);
}
const log = Array.from(
  { length: 120 },
  (_, i) => '2025-01-01 order ' + i + ' status=' + (i === 40 ? 'error' : 'ok') + ' step=payment',
);
test('whole-line chunking preserves order and answer reservation', () => {
  const chunks = chunk(log, 500 - 100);
  assert.deepEqual(chunks.flat(), log);
  assert.ok(chunks.length > 1);
  assert.ok(chunks.every((c) => c.reduce((s, x) => s + estimate(x), 0) <= 400));
  assert.deepEqual(prioritize(log), log.slice(39, 42));
});
test('oversize line cannot silently exceed context', () =>
  assert.throws(() => chunk(['ok', 'long '.repeat(300)], 400), /line 2/));
