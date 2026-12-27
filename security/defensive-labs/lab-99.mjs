import assert from 'node:assert/strict';

const encode = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
assert.equal(encode('A < B & C'), 'A &lt; B &amp; C');
assert.equal(encode('Books'), 'Books');
console.log('PASS 99');
