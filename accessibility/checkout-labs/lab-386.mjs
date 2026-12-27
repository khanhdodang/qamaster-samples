import assert from 'node:assert/strict';

const required = ['read total', 'keyboard checkout', 'understand errors', 'assistive technology'];
const evidence = new Set(['read total', 'understand errors', 'assistive technology']);
assert.deepEqual(
  required.filter((x) => !evidence.has(x)),
  ['keyboard checkout'],
);
evidence.add('keyboard checkout');
assert(required.every((x) => evidence.has(x)));
console.log('PASS 386');
