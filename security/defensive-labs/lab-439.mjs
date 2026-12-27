import assert from 'node:assert/strict';

const allowed = new Set(['https://checkout.example.test']);
const originHeader = (o) => (allowed.has(o) ? o : null);
assert.equal(originHeader('https://checkout.example.test'), 'https://checkout.example.test');
assert.equal(originHeader('https://other.example.test'), null);
console.log('PASS 439');
