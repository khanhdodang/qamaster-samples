// Check consistent help across web journey pages
// Pure local synthetic decision model, not browser, WCAG or assistive-technology conformance evidence.
import assert from 'node:assert/strict';
const relation = (order) => (order.indexOf('Help') > order.indexOf('Main') ? 'after' : 'before');
assert.equal(relation(['Header', 'Main', 'Help', 'Footer']), 'after');
assert.equal(relation(['Header', 'Help', 'Main', 'Footer']), 'before');
console.log('PASS: synthetic model 998');
