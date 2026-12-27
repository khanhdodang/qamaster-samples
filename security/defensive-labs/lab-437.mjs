import assert from 'node:assert/strict';

const targets = new Set(['catalog-service', 'delivery-service']);
const calls = [];
const call = (name) => {
  if (!targets.has(name)) return false;
  calls.push(name);
  return true;
};
assert(!call('unknown-service'));
assert.equal(calls.length, 0);
assert(call('catalog-service'));
console.log('PASS 437');
