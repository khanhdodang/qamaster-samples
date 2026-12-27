import test from 'node:test';
import assert from 'node:assert/strict';
import { runProject } from '../runtime.ts';
import { project } from './agent.ts';
const cases = [
  [
    'one ready',
    [
      {
        id: 'D1',
        severity: 'critical',
        build: 'B1',
        steps: 3,
        expected: true,
        actual: true,
        evidence: 'E1',
        reproduced: true,
      },
      {
        id: 'D2',
        severity: 'high',
        build: 'B1',
        steps: 2,
        expected: true,
        actual: true,
        evidence: '',
        reproduced: false,
      },
    ],
    {
      ready: ['D1'],
      needsReview: ['D2'],
    },
  ],
  [
    'missing actual',
    [
      {
        id: 'D1',
        severity: 'low',
        build: 'B1',
        steps: 1,
        expected: true,
        actual: false,
        evidence: 'E1',
        reproduced: true,
      },
    ],
    {
      ready: [],
      needsReview: ['D1'],
    },
  ],
  [
    'invalid severity',
    [
      {
        id: 'D1',
        severity: 'urgent',
        build: 'B1',
        steps: 1,
        expected: true,
        actual: true,
        evidence: 'E1',
        reproduced: true,
      },
    ],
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
