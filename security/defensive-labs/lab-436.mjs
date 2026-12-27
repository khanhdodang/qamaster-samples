import assert from 'node:assert/strict';

const allowed = (scopes, required, owner) => owner && scopes.includes(required);
assert(!allowed(['orders:read'], 'orders:write', true));
assert(!allowed(['orders:read-extra'], 'orders:read', true));
assert(!allowed(['orders:read'], 'orders:read', false));
assert(allowed(['orders:read'], 'orders:read', true));
console.log('PASS 436');
