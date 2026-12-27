import assert from 'node:assert/strict';
type Result = { ok: true; id: string } | { ok: false; code: string };
function label(r: Result) {
  return r.ok ? r.id : r.code;
}
assert.equal(label({ ok: true, id: 'order-1' }), 'order-1');
assert.equal(label({ ok: false, code: 'INVALID_CART' }), 'INVALID_CART');
console.log('PASS 874');
