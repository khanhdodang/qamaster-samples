// Validate clipboard privacy for mobile copy actions
// Pure local synthetic policy model, not native security evidence.
import assert from 'node:assert/strict';
const copy = (kind, value, previous) => (kind === 'public' ? value : previous);
assert.equal(copy('public', 'BOOK-42', 'OLD'), 'BOOK-42');
assert.equal(copy('secret', 'DEMO-RESET', 'BOOK-42'), 'BOOK-42');
console.log('PASS: synthetic model 988');
