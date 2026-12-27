import assert from 'node:assert/strict';

const meets = (w, h, exceptionReviewed = false) => (w >= 24 && h >= 24) || exceptionReviewed;
assert(meets(44, 44));
assert(!meets(20, 20));
assert(meets(20, 20, true));
console.log('PASS 395');
