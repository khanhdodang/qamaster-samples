import test from 'node:test';
import assert from 'node:assert/strict';
import { transaction, gate, validateGenerator, mix } from './model.mjs';
test('1000 synthetic transactions follow six exact target shares', () => {
  const rows = Array.from({ length: 1000 }, (_, i) => transaction(i));
  for (const item of mix)
    assert.equal(rows.filter((r) => r.name === item.name).length, item.weight * 10);
});
test('gate requires every transaction, rejects failed/error/latency cases', () => {
  const good = Array.from({ length: 100 }, (_, i) => ({
    name: transaction(i).name,
    ms: 100,
    ok: true,
  }));
  assert.equal(gate(good).pass, true);
  assert.equal(gate([]).pass, false);
  assert.equal(gate(good.map((r) => ({ ...r, ms: 3000 }))).pass, false);
  assert.equal(gate(good.map((r) => ({ ...r, ok: false }))).pass, false);
});
test('1000-user preflight must have authorization, measured capacity and headroom', () => {
  const evidence = {
    authorized: true,
    target: 'http://127.0.0.1:3001',
    sustainedUsers: 1000,
    cpuPercent: 65,
    memoryPercent: 70,
    droppedIterations: 0,
    runId: 'local-step-test',
  };
  assert.equal(validateGenerator(evidence, 1000), true);
  for (const bad of [
    { authorized: false },
    { sustainedUsers: 999 },
    { cpuPercent: 90 },
    { memoryPercent: 90 },
    { droppedIterations: 1 },
    { target: 'https://example.org' },
    { runId: '' },
  ])
    assert.equal(validateGenerator({ ...evidence, ...bad }, 1000), false);
});
