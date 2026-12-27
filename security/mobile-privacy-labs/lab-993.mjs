// Test mobile cache isolation after logout and account switching
// Pure local synthetic policy model, not native security evidence.
import assert from 'node:assert/strict';
const visible = (records, user) =>
  records
    .filter((r) => r.scope === 'public' || (user !== null && r.scope === user))
    .map((r) => r.value);
const rows = [
  { scope: 'A', value: 'PRIVATE-A' },
  { scope: 'B', value: 'PRIVATE-B' },
  { scope: 'public', value: 'CATALOG' },
];
assert.deepEqual(visible(rows, null), ['CATALOG']);
assert.deepEqual(visible(rows, 'B'), ['PRIVATE-B', 'CATALOG']);
console.log('PASS: synthetic model 993');
