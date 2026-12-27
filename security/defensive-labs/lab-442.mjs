import assert from 'node:assert/strict';

const disposition = (x) =>
  !x.reviewed ? 'pending' : x.confirmed ? 'confirmed' : x.rationale ? 'not applicable' : 'pending';
assert.equal(disposition({ reviewed: false, confirmed: false }), 'pending');
assert.equal(
  disposition({ reviewed: true, confirmed: false, rationale: 'unreachable in build' }),
  'not applicable',
);
assert.equal(disposition({ reviewed: true, confirmed: true }), 'confirmed');
console.log('PASS 442');
