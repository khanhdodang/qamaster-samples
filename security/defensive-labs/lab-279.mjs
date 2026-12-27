import assert from 'node:assert/strict';

const ready = (e) => e.sameBuild && e.denied && e.noData && e.noMutation && e.allowed;
const evidence = { sameBuild: true, denied: true, noData: true, noMutation: true, allowed: true };
assert(ready(evidence));
assert(!ready({ ...evidence, allowed: false }));
console.log('PASS 279');
