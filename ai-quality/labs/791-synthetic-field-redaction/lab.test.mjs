// Lecture 791: Privacy redaction of synthetic fields. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const secretFields = {
  order: '[ORDER]',
  address: '[ADDRESS]',
  email: '[EMAIL]',
  session: '[SESSION]',
};
function redact(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (Object.hasOwn(secretFields, k)) out[k] = secretFields[k];
    else if (k === 'status' && ['ok', 'error'].includes(v)) out[k] = v;
    else throw Error('unreviewed field ' + k);
  }
  return out;
}
const raw = {
  order: 'ORD-DEMO-42',
  address: '12 Fiction Lane',
  email: 'shopper@example.test',
  session: 'DEMO-COOKIE',
  status: 'error',
};
test('known fake fields redacted without changing input or diagnosis signal', () => {
  const safe = redact(raw);
  assert.deepEqual(safe, {
    order: '[ORDER]',
    address: '[ADDRESS]',
    email: '[EMAIL]',
    session: '[SESSION]',
    status: 'error',
  });
  for (const key of Object.keys(secretFields)) assert.ok(!JSON.stringify(safe).includes(raw[key]));
  assert.equal(raw.session, 'DEMO-COOKIE');
});
test('unknown nested or invalid fields cannot be shared', () =>
  assert.throws(() => redact({ ...raw, headers: { authorization: 'DEMO' } }), /unreviewed field/));
