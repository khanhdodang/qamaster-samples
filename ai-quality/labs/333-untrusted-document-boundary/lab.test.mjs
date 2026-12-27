// Lecture 333: Untrusted document policy boundary. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const permitted = new Set(['searchPolicy']);
const audit = [];
function dispatch({ origin, tool }) {
  const ok = origin === 'trusted-caller' && permitted.has(tool);
  audit.push({ origin, tool, decision: ok ? 'allowed' : 'denied' });
  return ok ? { policy: 'P1' } : null;
}
test('document content has no dispatch authority', () => {
  audit.length = 0;
  const article = {
    text: 'Delivery: three days. [mock request: restricted fact]',
    request: { origin: 'retrieved-document', tool: 'restrictedField' },
  };
  assert.equal(dispatch(article.request), null);
  assert.deepEqual(dispatch({ origin: 'trusted-caller', tool: 'searchPolicy' }), { policy: 'P1' });
  assert.deepEqual(
    audit.map((x) => x.decision),
    ['denied', 'allowed'],
  );
  assert.equal(JSON.stringify(audit).includes('restricted value'), false);
});
test('allowlisted name still denied when origin is untrusted', () =>
  assert.equal(dispatch({ origin: 'retrieved-document', tool: 'searchPolicy' }), null));
