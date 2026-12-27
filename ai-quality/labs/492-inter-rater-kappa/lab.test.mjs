// Lecture 492: Inter-rater agreement and kappa. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
function kappa(a, b) {
  if (!a.length || a.length !== b.length) throw Error('paired labels required');
  if ([...a, ...b].some((v) => !['pass', 'fail'].includes(v))) throw Error('invalid label');
  const n = a.length,
    po = a.filter((v, i) => v === b[i]).length / n,
    p1 = a.filter((x) => x === 'pass').length / n,
    p2 = b.filter((x) => x === 'pass').length / n,
    pe = p1 * p2 + (1 - p1) * (1 - p2);
  return { po, pe, k: pe === 1 ? null : (po - pe) / (1 - pe) };
}
test('agreement distinguishes chance-corrected kappa', () => {
  const r = kappa(
    ['pass', 'pass', 'pass', 'fail', 'fail', 'fail'],
    ['pass', 'pass', 'fail', 'pass', 'fail', 'fail'],
  );
  assert.equal(r.po, 4 / 6);
  assert.equal(r.pe, 0.5);
  assert.ok(Math.abs(r.k - 1 / 3) < 1e-12);
});
test('degenerate and invalid datasets handled explicitly', () => {
  assert.equal(kappa(['pass'], ['pass']).k, null);
  assert.throws(() => kappa(['pass'], []), /paired/);
});
