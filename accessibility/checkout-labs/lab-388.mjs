import assert from 'node:assert/strict';

const control = { role: 'button', name: 'Remove Book A', description: 'Removes one cart item' };
assert.equal(control.role, 'button');
assert.equal(control.name, 'Remove Book A');
assert.notEqual('Remove', control.name);
assert(control.description.includes('cart'));
console.log('PASS 388');
