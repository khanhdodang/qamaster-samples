import assert from 'node:assert/strict';
const coupon = (s: string) => s.trim().length > 0;
assert(!coupon(' '));
assert(!coupon(''));
assert(coupon(' SAVE '));
console.log('PASS 886');
