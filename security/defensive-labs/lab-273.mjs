import assert from 'node:assert/strict';

const text = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
assert.equal(text('A < B'), 'A &lt; B');
assert.equal(text('A & B'), 'A &amp; B');
console.log('PASS 273');
