import test from 'node:test';
import assert from 'node:assert/strict';
import { runProject } from '../runtime.ts';
import { project } from './agent.ts';
const cases = [
  [
    'normal',
    {
      id: 'R10',
      min: 1,
      max: 5,
    },
    [
      {
        source: 'R10',
        quantity: 0,
        accepted: false,
      },
      {
        source: 'R10',
        quantity: 1,
        accepted: true,
      },
      {
        source: 'R10',
        quantity: 3,
        accepted: true,
      },
      {
        source: 'R10',
        quantity: 5,
        accepted: true,
      },
      {
        source: 'R10',
        quantity: 6,
        accepted: false,
      },
    ],
  ],
  [
    'singleton',
    {
      id: 'R10',
      min: 7,
      max: 7,
    },
    [
      {
        source: 'R10',
        quantity: 6,
        accepted: false,
      },
      {
        source: 'R10',
        quantity: 7,
        accepted: true,
      },
      {
        source: 'R10',
        quantity: 8,
        accepted: false,
      },
    ],
  ],
  [
    'invalid bounds',
    {
      id: 'R10',
      min: 9,
      max: 2,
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
