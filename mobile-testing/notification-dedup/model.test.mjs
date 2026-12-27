import test from 'node:test';
import assert from 'node:assert/strict';
import { receive } from './model.mjs';
const event = { id: 'N1', order: 'O7' };
test('first allowed notification adds exactly one row and banner', () =>
  assert.deepEqual(receive([], event, true), { inbox: [event], banner: true, conflict: false }));
test('denied permission retains inbox, no banner', () => {
  assert.deepEqual(receive([], { id: 'N2', order: 'O8' }, false), {
    inbox: [{ id: 'N2', order: 'O8' }],
    banner: false,
    conflict: false,
  });
});
test('identical retry never displays duplicate banner', () => {
  const first = receive([], event, false);
  assert.deepEqual(receive(first.inbox, event, true), {
    inbox: [event],
    banner: false,
    conflict: false,
  });
});
test('same ID changed payload conflicts, invalid order rejects', () => {
  assert.deepEqual(receive([event], { ...event, order: 'O8' }, true), {
    inbox: [event],
    banner: false,
    conflict: true,
  });
  assert.throws(() => receive([], { id: 'N1', order: '?bad' }, true));
});
