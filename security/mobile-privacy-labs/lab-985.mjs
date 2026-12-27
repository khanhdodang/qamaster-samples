// Test sensitive mobile data across backup and restore
// Pure local synthetic policy model, not native security evidence.
import assert from 'node:assert/strict';
const allowed = new Set(['theme.json']);
const review = (names) => names.filter((n) => !allowed.has(n));
assert.deepEqual(review(['theme.json']), []);
assert.deepEqual(review(['theme.json', 'drafts.json']), ['drafts.json']);
console.log('PASS: synthetic model 985');
