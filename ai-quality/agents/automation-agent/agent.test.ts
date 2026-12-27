import test from 'node:test';
import assert from 'node:assert/strict';
import { runProject } from '../runtime.ts';
import { project } from './agent.ts';
const cases = [
  [
    'positive',
    {
      target: 'mock:bookcart',
      status: 200,
      quantity: 2,
    },
    {
      assertions: [
        {
          name: 'status',
          expected: '200',
          pass: true,
        },
        {
          name: 'quantity',
          expected: 'integer 0..99',
          pass: true,
        },
      ],
      passed: true,
    },
  ],
  [
    'negative',
    {
      target: 'mock:bookcart',
      status: 500,
      quantity: -1,
    },
    {
      assertions: [
        {
          name: 'status',
          expected: '200',
          pass: false,
        },
        {
          name: 'quantity',
          expected: 'integer 0..99',
          pass: false,
        },
      ],
      passed: false,
    },
  ],
  [
    'external denied',
    {
      target: 'https://example.invalid',
      status: 200,
      quantity: 2,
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
