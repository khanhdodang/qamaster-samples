// Review VoiceOver reading order and custom mobile actions
// Pure synthetic model, not AT or WCAG conformance.
import assert from 'node:assert/strict';
const list = ['A', 'B'];
const remove = (items, id) => items.filter((x) => x !== id);
assert.deepEqual(remove(list, 'B'), ['A']);
assert.deepEqual(remove(list, 'A'), ['B']);
console.log('PASS: synthetic model 1021');
