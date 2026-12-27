import test from 'node:test';
import assert from 'node:assert/strict';
import { transition, nextAction } from './model.mjs';
const start = { visibility: 'foreground', draft: 'B1', pending: null, order: null };
test('background does not resubmit or discard pending ID', () => {
  let s = transition(start, { type: 'submit', id: 'T7' });
  s = transition(s, { type: 'background' });
  assert.equal(s.pending, 'T7');
  assert.equal(nextAction(s), null);
});
test('resume after modeled restart queries original ID', () => {
  let s = transition(start, { type: 'submit', id: 'T7' });
  s = transition(s, { type: 'terminate' });
  s = JSON.parse(JSON.stringify(s));
  s = transition(s, { type: 'resume' });
  assert.deepEqual(nextAction(s), { type: 'query-status', id: 'T7' });
  assert.equal(s.draft, 'B1');
});
test('duplicate submit and wrong confirmation are ignored', () => {
  const s = transition(start, { type: 'submit', id: 'T7' });
  assert.equal(transition(s, { type: 'submit', id: 'T8' }), s);
  assert.equal(transition(s, { type: 'confirm', id: 'T8', order: 'O8' }), s);
});
test('matching confirmation clears pending once', () => {
  let s = transition(start, { type: 'submit', id: 'T7' });
  s = transition(s, { type: 'confirm', id: 'T7', order: 'O7' });
  assert.deepEqual(s, { visibility: 'foreground', draft: null, pending: null, order: 'O7' });
  assert.equal(transition(s, { type: 'confirm', id: 'T7', order: 'O7' }), s);
});
