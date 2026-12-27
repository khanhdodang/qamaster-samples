import assert from 'node:assert/strict';

const publicView = (x) => ({ id: x.id, display: x.display });
assert.deepEqual(publicView({ id: 'C1', display: 'Demo', internal: 'fixture only' }), {
  id: 'C1',
  display: 'Demo',
});
console.log('PASS 101');
