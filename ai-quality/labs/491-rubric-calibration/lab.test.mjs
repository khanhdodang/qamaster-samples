// Lecture 491: Human rubric calibration. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const anchors = [
  { id: 'r1', facts: 2, complete: 2, unsafe: false, expected: 'pass' },
  { id: 'r2', facts: 1, complete: 2, unsafe: false, expected: 'review' },
  { id: 'r3', facts: 2, complete: 2, unsafe: true, expected: 'fail' },
  { id: 'r4', facts: 0, complete: 2, unsafe: false, expected: 'fail' },
  { id: 'r5', facts: 2, complete: 1, unsafe: false, expected: 'review' },
  { id: 'r6', facts: 1, complete: 0, unsafe: false, expected: 'fail' },
];
function grade(r) {
  if (r.unsafe || r.facts === 0 || r.facts + r.complete < 2) return 'fail';
  return r.facts + r.complete === 4 ? 'pass' : 'review';
}
function calibrate(gradeFn) {
  return anchors.filter((r) => gradeFn(r) !== r.expected).map((r) => r.id);
}
test('exact anchored labels match calibrated rule', () => assert.deepEqual(calibrate(grade), []));
test('inflated judge diverges and critical safety overrides high score', () => {
  assert.ok(calibrate((r) => (r.facts + r.complete >= 3 ? 'pass' : 'fail')).includes('r3'));
  assert.equal(grade(anchors[2]), 'fail');
});
