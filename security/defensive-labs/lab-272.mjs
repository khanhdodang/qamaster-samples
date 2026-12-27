import assert from 'node:assert/strict';

const calls = [];
const query = (text, params) => calls.push({ text, params });
const lookup = (id) => query('SELECT id FROM orders WHERE id = $1', [id]);
lookup('book-1');
lookup('book.2');
assert.equal(calls[0].text, calls[1].text);
assert.deepEqual(calls[1].params, ['book.2']);
console.log('PASS 272');
