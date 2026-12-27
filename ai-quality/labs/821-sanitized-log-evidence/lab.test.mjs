// Lecture 821: Sanitized diagnostic log evidence. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const patterns = [
  [/(Bearer\s+)[\w.-]+/gi, '$1[TOKEN]'],
  [/[\w.+-]+@[\w.-]+/g, '[EMAIL]'],
  [/((?:api[_-]?key|password|session)=)\S+/gi, '$1[REDACTED]'],
  [/\b\d{16}\b/g, '[CARD]'],
];
function sanitize(raw) {
  if (/\b(?:credential|secret)=/i.test(raw)) throw Error('unreviewed confidential field');
  for (const [p, r] of patterns) raw = raw.replace(p, r);
  return raw;
}
const raw =
  'POST /checkout request=R42 user=qa@example.test Authorization: Bearer demo.token password=demo-pass session=demo-cookie card=1111222233334444 status=500';
test('seeded fake secrets removed while diagnostic context remains', () => {
  const safe = sanitize(raw);
  for (const value of [
    'qa@example.test',
    'demo.token',
    'demo-pass',
    'demo-cookie',
    '1111222233334444',
  ])
    assert.ok(!safe.includes(value));
  assert.match(safe, /request=R42/);
  assert.match(safe, /status=500/);
  assert.match(safe, /session=\[REDACTED\]/);
});
test('unreviewed credential field fails closed rather than trusting redactor', () =>
  assert.throws(() => sanitize('status=500 credential=DEMO'), /unreviewed/));
