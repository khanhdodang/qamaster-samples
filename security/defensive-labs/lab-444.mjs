import assert from 'node:assert/strict';

const needed = ['allowed', 'denied', 'input', 'privacy'];
const gate = (results) => needed.every((x) => results[x] === 'pass');
const good = { allowed: 'pass', denied: 'pass', input: 'pass', privacy: 'pass' };
assert(gate(good));
assert(!gate({ ...good, privacy: 'inconclusive' }));
console.log('PASS 444');
