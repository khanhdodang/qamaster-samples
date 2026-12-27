import assert from 'node:assert/strict';

const allow = (f) =>
  f.bytes > 0 && f.bytes <= 1000000 && f.declared === 'image/png' && f.validated === 'png';
assert(allow({ bytes: 100, declared: 'image/png', validated: 'png' }));
assert(!allow({ bytes: 100, declared: 'image/png', validated: 'unknown' }));
assert(!allow({ bytes: 1000001, declared: 'image/png', validated: 'png' }));
console.log('PASS 438');
