// Measure keyboard focus obscuration by sticky regions (WCAG 2.2)
// Pure local synthetic decision model, not browser, WCAG or assistive-technology conformance evidence.
import assert from 'node:assert/strict';
const visible = (top, bottom, footer) => Math.max(0, Math.min(bottom, footer) - top);
assert.equal(visible(594, 625, 580), 0);
assert.equal(visible(560, 600, 580), 20);
assert.equal(visible(500, 540, 580), 40);
console.log('PASS: synthetic model 994');
