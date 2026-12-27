import assert from 'node:assert/strict';

const safe = (x) => ({ requestId: x.requestId, status: x.status });
assert.deepEqual(safe({ requestId: 'r1', status: 422, address: 'synthetic', internal: 'demo' }), {
  requestId: 'r1',
  status: 422,
});
console.log('PASS 275');
