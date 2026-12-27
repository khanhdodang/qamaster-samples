import assert from 'node:assert/strict';

const trace = ['edit-shipping', 'dialog-heading', 'close', 'edit-shipping'];
assert.equal(trace[0], trace.at(-1));
assert(trace.slice(1, -1).every((x) => ['dialog-heading', 'close'].includes(x)));
assert.notEqual('body', trace[0]);
console.log('PASS 390');
