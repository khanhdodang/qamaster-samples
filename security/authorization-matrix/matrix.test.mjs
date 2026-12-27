import test from 'node:test';
import assert from 'node:assert/strict';
import { createService } from './policy.mjs';
const records = [
  { id: 'public-a', tenant: 'a', classification: 'public', assignee: 'alice', title: 'Public A' },
  {
    id: 'private-a',
    tenant: 'a',
    classification: 'private',
    assignee: 'alice',
    title: 'Private A',
  },
  { id: 'private-b', tenant: 'b', classification: 'private', assignee: 'bob', title: 'Private B' },
];
const actors = {
  viewer: { id: 'viewer', tenant: 'a', role: 'viewer' },
  editor: { id: 'alice', tenant: 'a', role: 'editor' },
  other: { id: 'charlie', tenant: 'a', role: 'editor' },
  external: { id: 'bob', tenant: 'b', role: 'editor' },
  unknown: { id: 'alice', tenant: 'a', role: 'unknown' },
};
const rows = [
  ['viewer', 'read', 'public-a', 200],
  ['viewer', 'read', 'private-a', 403],
  ['viewer', 'update', 'public-a', 403],
  ['editor', 'read', 'private-a', 200],
  ['editor', 'update', 'private-a', 200],
  ['other', 'update', 'private-a', 403],
  ['other', 'read', 'private-a', 403],
  ['external', 'read', 'public-a', 403],
  ['external', 'update', 'private-a', 403],
  ['unknown', 'read', 'public-a', 403],
  ['editor', 'read', 'missing', 403],
];
for (const [who, action, id, status] of rows) {
  test(who + ' ' + action + ' ' + id + ' -> ' + status, () => {
    const svc = createService(records);
    const before = svc.snapshot();
    const result =
      action === 'read' ? svc.read(actors[who], id) : svc.update(actors[who], id, 'changed');
    assert.equal(result.status, status);
    if (status === 403) {
      assert.equal(result.body, undefined);
      assert.deepEqual(svc.snapshot(), before);
    } else if (action === 'update') {
      assert.equal(result.body.title, 'changed');
      assert.equal(svc.snapshot().find((r) => r.id === id).title, 'changed');
      assert.deepEqual(
        svc.snapshot().filter((r) => r.id !== id),
        before.filter((r) => r.id !== id),
      );
    } else {
      assert.equal(result.body.id, id);
      assert.deepEqual(svc.snapshot(), before);
    }
  });
}
