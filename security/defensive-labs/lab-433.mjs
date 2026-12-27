import assert from 'node:assert/strict';

const sessions = new Map([['anon-1', 'anonymous']]);
sessions.delete('anon-1');
sessions.set('auth-2', 'customer');
assert(!sessions.has('anon-1'));
assert.equal(sessions.get('auth-2'), 'customer');
console.log('PASS 433');
