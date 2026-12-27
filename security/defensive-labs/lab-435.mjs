import assert from 'node:assert/strict';

const accept = (v, now) =>
  v.signatureVerified && v.iss === 'issuer-demo' && v.aud === 'checkout-demo' && now < v.exp;
const good = { signatureVerified: true, iss: 'issuer-demo', aud: 'checkout-demo', exp: 100 };
assert(accept(good, 99));
assert(!accept({ ...good, aud: 'other' }, 99));
assert(!accept({ ...good, signatureVerified: false }, 99));
assert(!accept(good, 100));
console.log('PASS 435');
