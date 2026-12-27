// Review prerecorded captions against a timed teaching clip
// Pure local synthetic decision model, not browser, WCAG or assistive-technology conformance evidence.
import assert from 'node:assert/strict';
const expected = ['Run the test', '[failure chime]', 'Inspect the failure'];
const missing = (actual) => expected.filter((x) => !actual.includes(x));
assert.deepEqual(missing(['Run the test', 'Inspect the file']), [
  '[failure chime]',
  'Inspect the failure',
]);
assert.deepEqual(missing(expected), []);
console.log('PASS: synthetic model 1003');
