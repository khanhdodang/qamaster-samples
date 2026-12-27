import test from 'node:test';
import assert from 'node:assert/strict';
import { editQuantity } from './model.mjs';
test('inclusive lower and upper boundaries', () => {
  assert.deepEqual(editQuantity(2, '1'), { accepted: true, value: 1 });
  assert.deepEqual(editQuantity(2, '99'), { accepted: true, value: 99 });
});
test('outside boundaries preserve prior value', () => {
  for (const text of ['0', '100', ''])
    assert.deepEqual(editQuantity(2, text), { accepted: false, value: 2 });
});
test('pasted invalid representations fail closed', () => {
  for (const text of ['01', '+1', '1.0', ' 1', '1\n', '١', '２'])
    assert.deepEqual(editQuantity(2, text), { accepted: false, value: 2 });
});
test('non-string and invalid prior state', () => {
  assert.deepEqual(editQuantity(2, 3), { accepted: false, value: 2 });
  assert.throws(() => editQuantity(0, '1'));
});
