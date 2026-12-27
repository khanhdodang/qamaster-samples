import assert from 'node:assert/strict';
const active = (expires: number, now: () => number) => now() < expires;
assert(active(100, () => 99));
assert(!active(100, () => 100));
assert(!active(100, () => 101));
console.log('PASS 881');
