import test from 'node:test'; import assert from 'node:assert/strict';
import {mobileConfig} from '../src/config.ts';
const base={MOBILE_PLATFORM:'android',MOBILE_APP:'/tmp/demo.apk',MOBILE_UDID:'emulator-5554'};
test('Android uses UiAutomator2 and explicit device',()=>{const c=mobileConfig(base);assert.equal(c.port,4723);assert.equal(c.capabilities['appium:automationName'],'UiAutomator2');assert.equal(c.capabilities['appium:udid'],'emulator-5554');});
test('iOS uses XCUITest and simulator application',()=>{const c=mobileConfig({...base,MOBILE_PLATFORM:'ios',MOBILE_APP:'/tmp/BookCart.app',MOBILE_UDID:'SIM-1',APPIUM_PORT:'4725'});assert.equal(c.capabilities['appium:automationName'],'XCUITest');assert.equal(c.port,4725);});
test('rejects missing or wrong platform artifacts and device',()=>{for(const patch of [{MOBILE_PLATFORM:'web'},{MOBILE_APP:'demo.apk'},{MOBILE_APP:'/tmp/demo.ipa'},{MOBILE_UDID:''},{APPIUM_PORT:'xyz'}])assert.throws(()=>mobileConfig({...base,...patch}));});
