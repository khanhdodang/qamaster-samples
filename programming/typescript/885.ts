import assert from 'node:assert/strict';
const request = { id: 'req-1', status: 401, token: 'fake-secret', email: 'private@example.test' };
const evidence = { id: request.id, status: request.status };
assert.deepEqual(evidence, { id: 'req-1', status: 401 });
assert(!JSON.stringify(evidence).includes('fake-secret'));
console.log('PASS 885');
