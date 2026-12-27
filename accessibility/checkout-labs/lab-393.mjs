import assert from 'node:assert/strict';

const usable = (viewport, body, clipped) => body <= viewport && !clipped;
assert(usable(320, 320, false));
assert(!usable(320, 400, false));
assert(!usable(320, 320, true));
console.log('PASS 393');
