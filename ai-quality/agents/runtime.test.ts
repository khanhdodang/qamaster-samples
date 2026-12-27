import test from 'node:test';
import assert from 'node:assert/strict';
import { runProject, requireValid, type Project } from './runtime.ts';
const p: Project<{ n: number }, { value: number }> = {
  id: 'demo',
  fixture: { n: 2 },
  analyze: (x) => {
    requireValid(Number.isInteger(x.n));
    return { value: x.n * 2 };
  },
};
test('preview, exact approval, and no mutation of fixture', () => {
  const a = runProject(p);
  assert.equal(a.status, 'approval-required');
  assert.deepEqual(a.records, []);
  assert.equal(a.proposal, runProject(p).proposal);
  const b = runProject(p, { approval: a.proposal });
  assert.equal(b.status, 'mock-recorded');
  assert.deepEqual(b.records, [{ action: 'mock.record:demo', report: { value: 4 } }]);
  assert.equal(b.cost, 4);
  assert.deepEqual(p.fixture, { n: 2 });
});
test('stale approval cannot commit changed report', () => {
  const a = runProject(p);
  const b = runProject(p, { input: { n: 3 }, approval: a.proposal });
  assert.equal(b.status, 'blocked');
  assert.deepEqual(b.records, []);
});
test('read allowlist denies an unknown resource before call', () => {
  const a = runProject(p, { resource: 'unknown' });
  assert.equal(a.status, 'blocked');
  assert.equal(a.calls, 0);
});
test('one transient failure retries within budget, no indefinite loop', () => {
  const a = runProject(p, { transientFailures: 1 });
  assert.equal(a.calls, 2);
  assert.equal(a.status, 'approval-required');
  assert.equal(runProject(p, { transientFailures: 3 }).calls, 2);
});
test('budget blocks retry and approval write independently', () => {
  assert.equal(runProject(p, { maxCalls: 1, transientFailures: 1 }).status, 'blocked');
  const a = runProject(p);
  const b = runProject(p, { maxCost: 2, approval: a.proposal });
  assert.equal(b.status, 'blocked');
  assert.deepEqual(b.records, []);
});
test('invalid input and policy fail closed without raw input in audit', () => {
  const a = runProject(p, { input: { n: NaN } });
  assert.equal(a.status, 'invalid-input');
  assert.deepEqual(a.records, []);
  assert.equal(runProject(p, { maxRetries: 3 }).calls, 0);
});
