import assert from 'node:assert/strict';

const active = (s, t) => !s.revoked && t < s.idle && t < s.absolute;
const s = { idle: 20, absolute: 100, revoked: false };
assert(active(s, 19));
assert(!active(s, 20));
assert(!active({ ...s, revoked: true }, 1));
console.log('PASS 270');
