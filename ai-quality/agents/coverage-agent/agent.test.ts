import test from 'node:test';
import assert from 'node:assert/strict';
import { runProject } from '../runtime.ts';
import { project } from './agent.ts';
const cases = [
  [
    'all states',
    {
      requirements: ['R1', 'R2', 'R3', 'R4'],
      tests: [
        {
          id: 'T1',
          source: 'R1',
          status: 'pass',
        },
        {
          id: 'T2',
          source: 'R2',
          status: 'pending',
        },
        {
          id: 'T3',
          source: 'R4',
          status: 'pass',
        },
        {
          id: 'T4',
          source: 'R4',
          status: 'fail',
        },
      ],
    },
    [
      {
        source: 'R1',
        status: 'passing',
      },
      {
        source: 'R2',
        status: 'unexecuted',
      },
      {
        source: 'R3',
        status: 'missing',
      },
      {
        source: 'R4',
        status: 'failing',
      },
    ],
  ],
  [
    'partial',
    {
      requirements: ['R1'],
      tests: [
        {
          id: 'T1',
          source: 'R1',
          status: 'pass',
        },
        {
          id: 'T2',
          source: 'R1',
          status: 'pending',
        },
      ],
    },
    [
      {
        source: 'R1',
        status: 'unexecuted',
      },
    ],
  ],
  [
    'unknown',
    {
      requirements: ['R1'],
      tests: [
        {
          id: 'T1',
          source: 'R2',
          status: 'pass',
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
