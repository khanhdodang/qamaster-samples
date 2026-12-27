import test from 'node:test';
import assert from 'node:assert/strict';
import { uninstall, reinstall, signIn, visibleOrders } from './model.mjs';
const state = {
  installed: true,
  local: { draft: 'B1', account: 'A1' },
  server: [
    { id: 'O7', account: 'A1' },
    { id: 'O8', account: 'A2' },
  ],
};
test('uninstall clears local only', () => {
  const u = uninstall(state);
  assert.equal(u.local, null);
  assert.equal(u.installed, false);
  assert.deepEqual(u.server, state.server);
  assert.equal(state.local.draft, 'B1');
});
test('reinstall begins signed out with no draft/orders', () => {
  const r = reinstall(uninstall(state));
  assert.deepEqual(r.local, { draft: null, account: null });
  assert.deepEqual(visibleOrders(r), []);
});
test('sign-in restores only account-scoped history', () => {
  const r = reinstall(uninstall(state));
  assert.deepEqual(visibleOrders(signIn(r, 'A1')), ['O7']);
  assert.deepEqual(visibleOrders(signIn(r, 'A2')), ['O8']);
});
test('uninstalled app and already installed reinstall reject invalid operations', () => {
  assert.throws(() => signIn(uninstall(state), 'A1'));
  assert.throws(() => reinstall(state));
});
