import test from 'node:test';
import assert from 'node:assert/strict';
import { mobileConfig } from '../src/config.ts';
const base = {
  MOBILE_PLATFORM: 'android',
  MOBILE_APP: '/tmp/demo.apk',
  MOBILE_UDID: 'emulator-5554',
};
test('Android uses UiAutomator2 and explicit device', () => {
  const c = mobileConfig(base);
  assert.equal(c.port, 4723);
  assert.equal(c.capabilities['appium:automationName'], 'UiAutomator2');
  assert.equal(c.capabilities['appium:udid'], 'emulator-5554');
});
test('iOS uses XCUITest and simulator application', () => {
  const c = mobileConfig({
    ...base,
    MOBILE_PLATFORM: 'ios',
    MOBILE_APP: '/tmp/BookCart.app',
    MOBILE_UDID: 'SIM-1',
    APPIUM_PORT: '4725',
  });
  assert.equal(c.capabilities['appium:automationName'], 'XCUITest');
  assert.equal(c.port, 4725);
});
test('rejects missing or wrong platform artifacts and device', () => {
  for (const patch of [
    { MOBILE_PLATFORM: 'web' },
    { MOBILE_APP: 'demo.apk' },
    { MOBILE_APP: '/tmp/demo.ipa' },
    { MOBILE_UDID: '' },
    { APPIUM_PORT: 'xyz' },
  ])
    assert.throws(() => mobileConfig({ ...base, ...patch }));
});

import { executionConfig } from '../src/config.ts';
const parallel = JSON.stringify([
  { udid: 'emulator-5554', systemPort: 8200, webviewDevtoolsPort: 9222, chromedriverPort: 9515 },
  { udid: 'emulator-5556', systemPort: 8201, webviewDevtoolsPort: 9223, chromedriverPort: 9516 },
]);
test('local workers select distinct devices and isolated ports', () => {
  const c = executionConfig({ ...base, MOBILE_DEVICES_JSON: parallel });
  assert.equal(c.maxInstances, 2);
  assert.equal(c.capabilities[1]['appium:systemPort'], 8201);
  assert.equal(c.capabilities[0]['wdio:maxInstances'], 1);
});
test('reject duplicate UDIDs, shared ports, missing ports or invalid matrix', () => {
  for (const matrix of [
    [
      { udid: 'a', systemPort: 8200 },
      { udid: 'a', systemPort: 8201 },
    ],
    [
      { udid: 'a', systemPort: 8200, webviewDevtoolsPort: 9222, chromedriverPort: 9515 },
      { udid: 'b', systemPort: 8201, webviewDevtoolsPort: 9222, chromedriverPort: 9516 },
    ],
    [],
    {},
    [{ udid: 'a' }, { udid: 'b' }],
  ])
    assert.throws(() => executionConfig({ ...base, MOBILE_DEVICES_JSON: JSON.stringify(matrix) }));
});
test('parallel iOS workers isolate WDA ports', () => {
  const c = executionConfig({
    ...base,
    MOBILE_PLATFORM: 'ios',
    MOBILE_APP: '/tmp/BookCart.app',
    MOBILE_DEVICES_JSON: '[{"udid":"a","wdaLocalPort":8100},{"udid":"b","wdaLocalPort":8101}]',
  });
  assert.equal(c.capabilities[1]['appium:wdaLocalPort'], 8101);
});
const cloud = {
  MOBILE_ALLOW_CLOUD: '1',
  MOBILE_DEVICE_NAME: 'Demo device',
  MOBILE_PLATFORM_VERSION: '14',
  BROWSERSTACK_USERNAME: 'fake',
  BROWSERSTACK_ACCESS_KEY: 'fake',
  SAUCE_USERNAME: 'fake',
  SAUCE_ACCESS_KEY: 'fake',
};
test('paid cloud is blocked without explicit flag even with credentials', () => {
  for (const provider of ['browserstack', 'sauce'])
    assert.throws(
      () =>
        executionConfig({ ...base, ...cloud, MOBILE_PROVIDER: provider, MOBILE_ALLOW_CLOUD: '0' }),
      /paid/,
    );
});
test('BrowserStack creates W3C capability without contacting the service', () => {
  const c = executionConfig({
    ...base,
    ...cloud,
    MOBILE_PROVIDER: 'browserstack',
    MOBILE_APP: 'bs://demo',
  });
  assert.equal(c.hostname, 'hub-cloud.browserstack.com');
  assert.equal(c.protocol, 'https');
  assert.equal(c.capabilities[0]['appium:app'], 'bs://demo');
  assert.ok(c.capabilities[0]['bstack:options']);
  assert.equal(c.maxInstances, 1);
});
test('Sauce creates regional W3C capability without contacting the service', () => {
  const c = executionConfig({
    ...base,
    ...cloud,
    MOBILE_PROVIDER: 'sauce',
    MOBILE_APP: 'storage:filename=demo.apk',
    SAUCE_REGION: 'eu-central-1',
  });
  assert.equal(c.hostname, 'ondemand.eu-central-1.saucelabs.com');
  assert.ok(c.capabilities[0]['sauce:options']);
});
test('reject invalid cloud app, credentials, region, provider or matrix', () => {
  const b = {
    ...base,
    ...cloud,
    MOBILE_PROVIDER: 'sauce',
    MOBILE_APP: 'storage:filename=demo.apk',
  };
  for (const patch of [
    { MOBILE_APP: '/tmp/demo.apk' },
    { SAUCE_ACCESS_KEY: '' },
    { SAUCE_REGION: 'unknown' },
    { MOBILE_PROVIDER: 'other' },
    { MOBILE_DEVICES_JSON: parallel },
    { MOBILE_DEVICE_NAME: '' },
  ])
    assert.throws(() => executionConfig({ ...b, ...patch }));
});
