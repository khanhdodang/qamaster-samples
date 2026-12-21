import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "online",
    {
      "output": "List of devices attached\nemulator-5554\tdevice\n",
      "serial": "emulator-5554"
    },
    [
      "adb",
      "-s",
      "emulator-5554",
      "shell",
      "dumpsys",
      "package",
      "com.example.bookcart"
    ]
  ],
  [
    "offline",
    {
      "output": "emulator-5554 offline",
      "serial": "emulator-5554"
    },
    null
  ],
  [
    "unauthorized",
    {
      "output": "emulator-5554 unauthorized",
      "serial": "emulator-5554"
    },
    null
  ],
  [
    "duplicate",
    {
      "output": "emulator-5554 device\nemulator-5554 device",
      "serial": "emulator-5554"
    },
    null
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
