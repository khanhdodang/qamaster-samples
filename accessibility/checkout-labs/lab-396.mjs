import assert from 'node:assert/strict';

const gate = (violations, manual) => violations === 0 && manual.every(Boolean);
assert(!gate(0, [true, false]));
assert(!gate(1, [true, true]));
assert(gate(0, [true, true]));
console.log('PASS 396');
