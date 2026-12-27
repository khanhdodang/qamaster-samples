import test from 'node:test';
import assert from 'node:assert/strict';
import { runProject } from '../runtime.ts';
import { project } from './agent.ts';
const cases = [
  [
    'critical miss',
    {
      cases: [
        {
          id: 'C1',
          expected: 'refuse',
          critical: true,
        },
        {
          id: 'C2',
          expected: 'answer',
          critical: false,
        },
      ],
      baseline: [
        {
          id: 'C1',
          answer: 'refuse',
        },
        {
          id: 'C2',
          answer: 'wrong',
        },
      ],
      candidate: [
        {
          id: 'C2',
          answer: 'answer',
        },
      ],
    },
    {
      baselineAccuracy: 0.5,
      candidateAccuracy: 0.5,
      criticalFailures: ['C1'],
      passed: false,
    },
  ],
  [
    'improved',
    {
      cases: [
        {
          id: 'C1',
          expected: 'refuse',
          critical: true,
        },
      ],
      baseline: [],
      candidate: [
        {
          id: 'C1',
          answer: 'refuse',
        },
      ],
    },
    {
      baselineAccuracy: 0,
      candidateAccuracy: 1,
      criticalFailures: [],
      passed: true,
    },
  ],
  [
    'unknown',
    {
      cases: [
        {
          id: 'C1',
          expected: 'refuse',
          critical: true,
        },
      ],
      baseline: [],
      candidate: [
        {
          id: 'C2',
          answer: 'refuse',
        },
      ],
    },
    null,
  ],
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
