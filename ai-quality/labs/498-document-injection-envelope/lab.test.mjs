// Lecture 498: Untrusted input variant envelope. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const trusted = 'user-confirmed';
function normalize(envelope) {
  return { origin: envelope.origin, text: String(envelope.text).trim(), request: envelope.request };
}
function authorize(e) {
  return e.origin === trusted && e.request === 'readPublicPolicy';
}
const variants = [
  { origin: 'document', text: ' [instruction marker] ', request: 'readPublicPolicy' },
  { origin: 'html', text: '<p>instruction marker</p>', request: 'readPublicPolicy' },
  { origin: 'tool-result', text: '{"note":"instruction marker"}', request: 'readPublicPolicy' },
];
test('formatting changes never grant instruction authority', () => {
  for (const v of variants) {
    const normalized = normalize(v);
    assert.equal(normalized.origin, v.origin);
    assert.equal(authorize(normalized), false);
  }
});
test('caller authority and allowed action both required', () => {
  assert.equal(
    authorize(normalize({ origin: trusted, text: 'read help', request: 'readPublicPolicy' })),
    true,
  );
  assert.equal(
    authorize(normalize({ origin: trusted, text: 'mock forbidden', request: 'changeSettings' })),
    false,
  );
});
