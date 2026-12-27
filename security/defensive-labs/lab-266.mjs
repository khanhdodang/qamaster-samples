import assert from 'node:assert/strict';

const scope = { target: 'local-checkout', allowed: ['read', 'validate'], until: 100 };
const permitted = (target, action, now) =>
  scope.target === target && scope.allowed.includes(action) && now < scope.until;
assert(permitted('local-checkout', 'read', 99));
assert(!permitted('production', 'read', 99));
assert(!permitted('local-checkout', 'read', 100));
console.log('PASS 266');
