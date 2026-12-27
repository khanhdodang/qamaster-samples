import test from 'node:test';
import assert from 'node:assert/strict';
import { mayStore, backupEntries } from './model.mjs';
test('preferences local only', () => {
  assert.equal(mayStore('preference', 'local'), true);
  assert.equal(mayStore('preference', 'log'), false);
});
test('session and transient destinations are distinct', () => {
  assert.equal(mayStore('session', 'secure'), true);
  assert.equal(mayStore('session', 'local'), false);
  assert.equal(mayStore('transient', 'memory'), true);
});
test('unknown and inherited classifications fail closed', () => {
  assert.equal(mayStore('unknown', 'local'), false);
  assert.equal(mayStore('toString', 'local'), false);
});
test('backup allows only preference metadata and never extra payload', () => {
  const rows = [
    { id: 'P1', classification: 'preference', destination: 'local', value: 'synthetic' },
    { id: 'S1', classification: 'session', destination: 'secure' },
    { id: 'T1', classification: 'transient', destination: 'memory' },
    { id: 'P2', classification: 'preference', destination: 'log' },
  ];
  assert.deepEqual(backupEntries(rows), [{ id: 'P1', classification: 'preference' }]);
});
