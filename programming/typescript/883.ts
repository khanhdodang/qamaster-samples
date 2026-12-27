import assert from 'node:assert/strict';
type Order = { address?: string; email?: string };
type Policy = (o: Order) => boolean;
const shipping: Policy = (o) => Boolean(o.address);
const digital: Policy = (o) => Boolean(o.email);
const check = (o: Order, p: Policy) => p(o);
assert(!check({ email: 'x@example.test' }, shipping));
assert(check({ email: 'x@example.test' }, digital));
console.log('PASS 883');
