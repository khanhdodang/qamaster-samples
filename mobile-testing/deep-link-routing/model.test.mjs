import test from 'node:test';
import assert from 'node:assert/strict';
import { route } from './model.mjs';
const allowed = new Set(['O7']);
test('known authorized order routes', () =>
  assert.deepEqual(route('bookcart://order/O7', allowed), { kind: 'order', id: 'O7' }));
test('valid but unauthorized order is forbidden', () =>
  assert.deepEqual(route('bookcart://order/O8', allowed), { kind: 'forbidden' }));
test('malformed links are rejected without partial parsing', () => {
  for (const link of [
    'https://order/O7',
    'bookcart://order/O7?x=1',
    'bookcart://order/O7#x',
    'bookcart://order/%4F7',
    'bookcart://order/O7/more',
    'bookcart://order/O7\n',
    'bookcart://other/O7',
  ])
    assert.deepEqual(route(link, allowed), { kind: 'invalid' });
});
test('authorization changes separately from link syntax', () =>
  assert.deepEqual(route('bookcart://order/O8', new Set(['O8'])), { kind: 'order', id: 'O8' }));
