// Verify retention and deletion outcomes across a fictional API data lifecycle
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const active = (rows, today) => rows.filter((r) => today - r.day < 7).map((r) => r.id);
const rows = [
  { id: 'A', day: 3 },
  { id: 'B', day: 4 },
];
assert.deepEqual(active(rows, 10), ['B']);
assert.deepEqual(active(rows, 10), ['B']);
assert.deepEqual(active(rows, 9), ['A', 'B']);
console.log('PASS: synthetic model 1011');
