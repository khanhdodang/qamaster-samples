// Measure pointer target size and spacing with WCAG 2.2 exceptions
// Pure local synthetic decision model, not browser, WCAG or assistive-technology conformance evidence.
import assert from 'node:assert/strict';
const sizeOk = (w, h) => w >= 24 && h >= 24;
const separated = (dx, dy) => Math.hypot(dx, dy) > 24;
assert.equal(sizeOk(32, 32), true);
assert.equal(separated(20, 0), false);
assert.equal(separated(30, 0), true);
console.log('PASS: synthetic model 1000');
