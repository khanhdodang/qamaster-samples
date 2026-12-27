import { isAbsolute } from 'node:path';
type Env = Record<string, string | undefined>;
type Device = {
  udid: string;
  systemPort?: number;
  wdaLocalPort?: number;
  webviewDevtoolsPort?: number;
  chromedriverPort?: number;
};
function port(value: unknown) {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1024 || value > 65535)
    throw new Error('Invalid or missing device port');
  return value;
}
function platformName(env: Env) {
  if (env.MOBILE_PLATFORM === 'android') return 'Android';
  if (env.MOBILE_PLATFORM === 'ios') return 'iOS';
  throw new Error('MOBILE_PLATFORM must be android or ios');
}
export function mobileConfig(env: Env) {
  const platform = platformName(env);
  const app = env.MOBILE_APP;
  if (
    !app ||
    !isAbsolute(app) ||
    !(platform === 'Android' ? app.endsWith('.apk') : app.endsWith('.app'))
  )
    throw new Error('MOBILE_APP must be an absolute path to the demo APK or simulator .app');
  const udid = env.MOBILE_UDID;
  if (!udid || !/^[a-zA-Z0-9_.:-]+$/.test(udid))
    throw new Error('Select an authorized emulator/simulator with MOBILE_UDID');
  return {
    port: port(Number(env.APPIUM_PORT ?? '4723')),
    capabilities: {
      platformName: platform,
      'appium:automationName': platform === 'Android' ? 'UiAutomator2' : 'XCUITest',
      'appium:udid': udid,
      'appium:app': app,
      'appium:noReset': false,
      'appium:newCommandTimeout': 60,
    },
  };
}
export function executionConfig(env: Env) {
  const provider = env.MOBILE_PROVIDER ?? 'local';
  const platform = platformName(env);
  if (provider === 'local') {
    const devices: Device[] = env.MOBILE_DEVICES_JSON
      ? JSON.parse(env.MOBILE_DEVICES_JSON)
      : [{ udid: env.MOBILE_UDID ?? '' }];
    if (!Array.isArray(devices) || !devices.length || devices.length > 8)
      throw new Error('Select 1–8 authorized devices');
    const ids = new Set<string>(),
      ports = new Set<number>();
    const serverPort = port(Number(env.APPIUM_PORT ?? '4723'));
    ports.add(serverPort);
    const capabilities = devices.map((device) => {
      if (!device || typeof device.udid !== 'string' || ids.has(device.udid))
        throw new Error('Unique device UDIDs required');
      ids.add(device.udid);
      const base = mobileConfig({ ...env, MOBILE_UDID: device.udid }).capabilities;
      const isolated: Record<string, number> = {};
      const keys =
        platform === 'Android'
          ? (['systemPort', 'webviewDevtoolsPort', 'chromedriverPort'] as const)
          : (['wdaLocalPort'] as const);
      for (const key of keys) {
        if (devices.length === 1 && device[key] === undefined) continue;
        const p = port(device[key]);
        if (ports.has(p)) throw new Error('Device ports must be unique');
        ports.add(p);
        isolated['appium:' + key] = p;
      }
      return { ...base, ...isolated, 'wdio:maxInstances': 1 };
    });
    return {
      hostname: '127.0.0.1',
      port: serverPort,
      path: '/',
      protocol: 'http' as const,
      capabilities,
      maxInstances: devices.length,
      app: env.MOBILE_APP,
    };
  }
  if (provider !== 'browserstack' && provider !== 'sauce')
    throw new Error('Unknown MOBILE_PROVIDER');
  if (env.MOBILE_ALLOW_CLOUD !== '1')
    throw new Error(
      'Cloud sessions are paid: explicit authorization and MOBILE_ALLOW_CLOUD=1 required',
    );
  if (env.MOBILE_DEVICES_JSON) throw new Error('Cloud runs use a single explicit device');
  const user = provider === 'browserstack' ? env.BROWSERSTACK_USERNAME : env.SAUCE_USERNAME;
  const key = provider === 'browserstack' ? env.BROWSERSTACK_ACCESS_KEY : env.SAUCE_ACCESS_KEY;
  const app = env.MOBILE_APP,
    device = env.MOBILE_DEVICE_NAME,
    version = env.MOBILE_PLATFORM_VERSION;
  if (
    !user ||
    !key ||
    !device ||
    !version ||
    !app ||
    !(provider === 'browserstack' ? /^bs:\/\/.+/.test(app) : /^storage:.+/.test(app))
  )
    throw new Error('Cloud credentials, uploaded app ID, device and OS version are required');
  const base = {
    platformName: platform,
    'appium:automationName': platform === 'Android' ? 'UiAutomator2' : 'XCUITest',
    'appium:app': app,
    'appium:deviceName': device,
    'appium:platformVersion': version,
    'appium:noReset': false,
    'appium:newCommandTimeout': 60,
    'wdio:maxInstances': 1,
  };
  const region = env.SAUCE_REGION ?? 'us-west-1';
  if (provider === 'sauce' && !['us-west-1', 'us-east-4', 'eu-central-1'].includes(region))
    throw new Error('Invalid Sauce region');
  return {
    hostname:
      provider === 'browserstack'
        ? 'hub-cloud.browserstack.com'
        : 'ondemand.' + region + '.saucelabs.com',
    port: 443,
    path: '/wd/hub',
    protocol: 'https' as const,
    user,
    key,
    maxInstances: 1,
    capabilities: [
      provider === 'browserstack'
        ? {
            ...base,
            'bstack:options': {
              projectName: 'QA Masterclass',
              buildName: 'BookCart capstone',
              sessionName: 'Mobile regression',
            },
          }
        : { ...base, 'sauce:options': { name: 'BookCart capstone', build: 'QA Masterclass' } },
    ],
  };
}
