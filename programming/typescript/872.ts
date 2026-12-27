import assert from 'node:assert/strict';
const changes = 'docs/readme.md\napi/cart.json\napi/cart.json\napi/login.json';
const relevant = [...new Set(changes.split('\n').filter((p) => p.startsWith('api/')))].sort();
assert.deepEqual(relevant, ['api/cart.json', 'api/login.json']);
console.log('PASS 872');
