// Validate authorization when mobile deep links reopen private routes
// Pure local synthetic policy model, not native security evidence.
import assert from 'node:assert/strict';
const route = (name, user, owner) =>
  name === 'catalog'
    ? 'catalog'
    : name !== 'detail'
      ? 'home'
      : !user
        ? 'sign-in'
        : user === owner
          ? 'detail'
          : 'deny';
assert.equal(route('detail', 'B', 'A'), 'deny');
assert.equal(route('detail', null, 'A'), 'sign-in');
assert.equal(route('detail', 'A', 'A'), 'detail');
assert.equal(route('other', 'A', 'A'), 'home');
console.log('PASS: synthetic model 991');
