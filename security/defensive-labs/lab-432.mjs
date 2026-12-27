import assert from 'node:assert/strict';

const permit = (actor, action, tenant) =>
  actor.tenant === tenant &&
  ((actor.role === 'support' && action === 'view') || actor.role === 'manager');
const a = { role: 'support', tenant: 'A' };
assert(permit(a, 'view', 'A'));
assert(!permit(a, 'edit', 'A'));
assert(!permit(a, 'view', 'B'));
console.log('PASS 432');
