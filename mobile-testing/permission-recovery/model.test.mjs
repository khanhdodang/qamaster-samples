import test from 'node:test';
import assert from 'node:assert/strict';
import { action } from './model.mjs';
test('unrelated launch never requests permission', () => {
  for (const p of ['not-requested', 'granted', 'denied', 'blocked'])
    assert.equal(action(p, 'home'), 'stay');
});
test('explicit photo action requests when not asked', () =>
  assert.equal(action('not-requested', 'add-photo'), 'request'));
test('granted, denied and blocked each have a distinct recovery path', () => {
  assert.equal(action('granted', 'add-photo'), 'open-camera');
  assert.equal(action('denied', 'add-photo'), 'show-rationale');
  assert.equal(action('blocked', 'add-photo'), 'open-settings');
});
test('unknown states fail closed', () => assert.throws(() => action('unknown', 'add-photo')));
