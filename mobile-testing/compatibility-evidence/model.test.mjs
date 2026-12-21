import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "no evidence",
    {
      "build": "B2",
      "rows": []
    },
    [
      "android-phone-26",
      "android-tablet-35",
      "ios-phone-16",
      "ipad-18"
    ]
  ],
  [
    "one valid",
    {
      "build": "B2",
      "rows": [
        {
          "cell": "android-phone-26",
          "build": "B2",
          "result": "pass"
        }
      ]
    },
    [
      "android-tablet-35",
      "ios-phone-16",
      "ipad-18"
    ]
  ],
  [
    "stale ignored",
    {
      "build": "B2",
      "rows": [
        {
          "cell": "android-phone-26",
          "build": "B1",
          "result": "pass"
        }
      ]
    },
    [
      "android-phone-26",
      "android-tablet-35",
      "ios-phone-16",
      "ipad-18"
    ]
  ],
  [
    "contradiction stays gap",
    {
      "build": "B2",
      "rows": [
        {
          "cell": "android-phone-26",
          "build": "B2",
          "result": "pass"
        },
        {
          "cell": "android-phone-26",
          "build": "B2",
          "result": "fail"
        }
      ]
    },
    [
      "android-phone-26",
      "android-tablet-35",
      "ios-phone-16",
      "ipad-18"
    ]
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
