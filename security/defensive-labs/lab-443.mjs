import assert from 'node:assert/strict';

const ready = (x) => x.target === 'local-fixture' && x.approved && x.bounded && x.stopRule;
const plan = { target: 'local-fixture', approved: true, bounded: true, stopRule: true };
assert(ready(plan));
assert(!ready({ ...plan, stopRule: false }));
assert(!ready({ ...plan, target: 'external' }));
console.log('PASS 443');
