// Separate readable and writable properties in an API contract
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const update = (state, payload) =>
  Object.keys(payload).every((k) => k === 'displayName')
    ? { ok: true, state: { ...state, ...payload } }
    : { ok: false, state };
const initial = { displayName: 'Reader', membership: 'basic' };
assert.deepEqual(update(initial, { displayName: 'Reader2', membership: 'premium' }), {
  ok: false,
  state: initial,
});
assert.equal(update(initial, { displayName: 'Reader2' }).state.displayName, 'Reader2');
console.log('PASS: synthetic model 1009');
