import test from 'node:test';
import assert from 'node:assert/strict';
import { startTarget } from './checkout-target.mjs';
const mode = process.env.CAPSTONE_FIXTURE_MODE ?? 'healthy';
test('contract: status and exact synthetic cart identity', async () => {
  const s = await startTarget(mode);
  try {
    const r = await fetch(s.url + '/cart/fixture-1');
    assert.equal(r.status, 200);
    const body = await r.json();
    assert.equal(body.id, 'fixture-1');
    assert.equal(body.quantity, 2);
    assert.equal(body.unitPrice, 10);
  } finally {
    await s.close();
  }
});
test('R1 total equals quantity times unit price', async () => {
  const s = await startTarget(mode);
  try {
    const r = await fetch(s.url + '/cart/fixture-1');
    assert.equal(r.status, 200);
    const body = await r.json();
    assert.equal(body.total, 20, 'R1 expected 20 for quantity 2 and price 10');
  } finally {
    await s.close();
  }
});
