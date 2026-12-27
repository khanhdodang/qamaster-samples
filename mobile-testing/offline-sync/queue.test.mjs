import test from 'node:test';
import assert from 'node:assert/strict';
import { startFixture } from './fixture.mjs';
import { NoteQueue, postNote } from './queue.mjs';

test('offline edit, lost acknowledgement, restart and retry commit once', async (t) => {
  const fixture = await startFixture();
  t.after(() => fixture.close());
  const send = (note) => postNote(fixture.url, note);
  const note = { id: 'note-1', text: 'synthetic draft' };
  const queue = new NoteQueue();
  queue.enqueue(note);
  await queue.sync(send, false);
  assert.equal(fixture.committed.size, 0);
  assert.deepEqual(queue.snapshot(), [note]);
  const result = await queue.sync(send, true);
  assert.deepEqual(result.acknowledged, []);
  assert.equal(fixture.committed.size, 1);
  const restored = new NoteQueue(JSON.parse(JSON.stringify(queue.snapshot())));
  assert.deepEqual((await restored.sync(send, true)).acknowledged, ['note-1']);
  assert.equal(fixture.committed.size, 1);
  assert.equal(fixture.committed.get('note-1'), note.text);
  assert.deepEqual(restored.snapshot(), []);
});

test('conflicting ID is visible and stays pending rather than overwriting data', async (t) => {
  const fixture = await startFixture();
  t.after(() => fixture.close());
  const send = (note) => postNote(fixture.url, note);
  const a = new NoteQueue([{ id: 'same', text: 'first' }]);
  await a.sync(send, true);
  const b = new NoteQueue([{ id: 'same', text: 'different' }]);
  assert.deepEqual((await b.sync(send, true)).blocked, ['same']);
  assert.equal(fixture.committed.get('same'), 'first');
  assert.equal(b.snapshot().length, 1);
});
