import test from 'node:test';
import assert from 'node:assert/strict';
import { plan } from './preflight.mjs';
const target = '11111111-1111-4111-8111-111111111111';
const other = '22222222-2222-4222-8222-222222222222';
const runtime = 'com.apple.CoreSimulator.SimRuntime.iOS-18-0';
const fixture = () => ({
  host: 'darwin',
  xcode: 'approved',
  expectedXcode: 'approved',
  udid: target,
  runtime,
  inventory: {
    devices: {
      [runtime]: [
        { udid: target, name: 'BookCart iPhone', state: 'Shutdown', isAvailable: true },
        { udid: other, name: 'Other owner', state: 'Booted', isAvailable: true },
      ],
    },
  },
  artifact: {
    target: 'iphonesimulator',
    path: 'build/BookCart.app',
    bundleId: 'demo.bookcart',
    expectedBundleId: 'demo.bookcart',
  },
});
test('owned shutdown simulator produces explicit scoped commands', () => {
  const p = plan(fixture());
  assert.equal(p.ready, true);
  assert.deepEqual(p.commands[0], ['xcrun', 'simctl', 'boot', target]);
  assert.deepEqual(p.commands[2], ['xcrun', 'simctl', 'install', target, 'build/BookCart.app']);
  assert.deepEqual(p.cleanup, [['xcrun', 'simctl', 'shutdown', target]]);
  assert.ok(p.commands.every((c) => !c.includes(other) && !c.includes('booted')));
});
test('prebooted authorized simulator is not shut down by this plan', () => {
  const f = fixture();
  f.inventory.devices[runtime][0].state = 'Booted';
  const p = plan(f);
  assert.equal(p.ready, true);
  assert.equal(p.commands[0][2], 'bootstatus');
  assert.deepEqual(p.cleanup, []);
});
test('Linux cannot masquerade as a successful iOS plan', () => {
  const p = plan({ ...fixture(), host: 'linux' });
  assert.equal(p.ready, false);
  assert.ok(p.errors.includes('macOS required'));
  assert.deepEqual(p.commands, []);
});
test('wrong runtime or Xcode version fails closed', () => {
  const f = fixture();
  assert.ok(plan({ ...f, runtime: 'different' }).errors.includes('runtime mismatch'));
  assert.ok(plan({ ...f, xcode: 'other' }).errors.includes('Xcode mismatch'));
});
test('unknown, ambiguous and unavailable UUID cannot silently select another simulator', () => {
  const f = fixture();
  assert.equal(plan({ ...f, udid: 'booted' }).ready, false);
  f.inventory.devices[runtime].push({ ...f.inventory.devices[runtime][0] });
  assert.equal(plan(f).ready, false);
  const g = fixture();
  g.inventory.devices[runtime][0].isAvailable = false;
  assert.equal(plan(g).ready, false);
});
test('a device artifact or wrong bundle ID cannot be installed as a simulator artifact', () => {
  const f = fixture();
  assert.equal(plan({ ...f, artifact: { ...f.artifact, target: 'iphoneos' } }).ready, false);
  assert.equal(plan({ ...f, artifact: { ...f.artifact, bundleId: 'other.app' } }).ready, false);
});
test('in-flight state must be resolved before planning', () => {
  const f = fixture();
  f.inventory.devices[runtime][0].state = 'Shutting Down';
  assert.equal(plan(f).ready, false);
});
