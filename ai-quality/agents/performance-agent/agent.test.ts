import test from 'node:test';
import assert from 'node:assert/strict';
import { runProject } from '../runtime.ts';
import { project } from './agent.ts';
const cases = [
  [
    'gate fail',
    [
      {
        ms: 100,
        ok: true,
      },
      {
        ms: 150,
        ok: true,
      },
      {
        ms: 250,
        ok: true,
      },
      {
        ms: 600,
        ok: false,
      },
    ],
    {
      p95: 600,
      errorPercent: 25,
      passed: false,
    },
  ],
  [
    'boundary',
    [
      {
        ms: 500,
        ok: true,
      },
      {
        ms: 100,
        ok: true,
      },
    ],
    {
      p95: 500,
      errorPercent: 0,
      passed: true,
    },
  ],
  ['empty', [], null],
];
for (const [name, input, expected] of cases)
  test(String(name), () => {
    const a = runProject(project, { input: input as typeof project.fixture });
    if (expected === null) {
      assert.ok(['blocked', 'invalid-input'].includes(a.status));
      assert.deepEqual(a.records, []);
    } else {
      assert.equal(a.status, 'approval-required');
      assert.deepEqual(a.report, expected);
      assert.deepEqual(a.records, []);
    }
  });
test('approval records only the exact preview and rejects stale hash', () => {
  const preview = runProject(project);
  assert.equal(preview.status, 'approval-required');
  const blocked = runProject(project, { approval: '0'.repeat(64) });
  assert.equal(blocked.status, 'blocked');
  assert.deepEqual(blocked.records, []);
  const committed = runProject(project, { approval: preview.proposal });
  assert.equal(committed.status, 'mock-recorded');
  assert.equal(committed.records.length, 1);
  assert.deepEqual(committed.records[0].report, preview.report);
});
