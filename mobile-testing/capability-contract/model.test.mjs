import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "android",
    {
      "platformName": "Android",
      "appium:automationName": "UiAutomator2",
      "appium:app": "BookCart.apk",
      "appium:udid": "emulator-5554"
    },
    []
  ],
  [
    "ios",
    {
      "platformName": "iOS",
      "appium:automationName": "XCUITest",
      "appium:app": "BookCart.app",
      "appium:udid": "sim-1"
    },
    []
  ],
  [
    "mismatch",
    {
      "platformName": "Android",
      "appium:automationName": "XCUITest",
      "appium:app": "BookCart.ipa",
      "appium:udid": "emulator-5554"
    },
    [
      "driver",
      "app"
    ]
  ],
  [
    "prefix and target",
    {
      "platformName": "Android",
      "automationName": "UiAutomator2",
      "appium:app": "BookCart.apk"
    },
    [
      "driver",
      "device",
      "prefix"
    ]
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
