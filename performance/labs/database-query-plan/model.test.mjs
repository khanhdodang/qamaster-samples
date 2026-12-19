import test from 'node:test';
import assert from 'node:assert/strict';
import { comparePlans } from './model.mjs';

test('index changes the access path without changing query results', () => {
  const r = comparePlans();
  assert.match(r.before.join(' '), /SCAN orders/i);
  assert.match(r.after.join(' '), /SEARCH orders.*orders_customer_status/i);
  assert.equal(r.rowsBefore.length, 17);
  assert.deepEqual(r.rowsAfter, r.rowsBefore);
});
