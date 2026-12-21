import { isAbsolute } from 'node:path';
export function mobileConfig(env: Record<string,string|undefined>) {
  const platform = env.MOBILE_PLATFORM;
  if (platform !== 'android' && platform !== 'ios') throw new Error('MOBILE_PLATFORM must be android or ios');
  const app = env.MOBILE_APP;
  if (!app || !isAbsolute(app) || !(platform === 'android' ? app.endsWith('.apk') : app.endsWith('.app'))) throw new Error('MOBILE_APP must be an absolute path to the demo APK or simulator .app');
  const udid = env.MOBILE_UDID;
  if (!udid || !/^[a-zA-Z0-9_.:-]+$/.test(udid)) throw new Error('Select an authorized emulator/simulator with MOBILE_UDID');
  const port = Number(env.APPIUM_PORT ?? '4723');
  if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid Appium port');
  return {port, capabilities: {
    platformName: platform === 'android' ? 'Android' : 'iOS',
    'appium:automationName': platform === 'android' ? 'UiAutomator2' : 'XCUITest',
    'appium:udid': udid, 'appium:app': app, 'appium:noReset': false,
    'appium:newCommandTimeout': 60,
  }};
}
