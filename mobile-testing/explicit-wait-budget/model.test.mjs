import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "deadline inclusive",
    [
      {
        "ms": 0,
        "displayed": false,
        "enabled": false
      },
      {
        "ms": 2000,
        "displayed": true,
        "enabled": true
      }
    ],
    {
      "readyAt": 2000
    }
  ],
  [
    "late",
    [
      {
        "ms": 2001,
        "displayed": true,
        "enabled": true
      }
    ],
    "timeout"
  ],
  [
    "disabled",
    [
      {
        "ms": 100,
        "displayed": true,
        "enabled": false
      }
    ],
    "timeout"
  ],
  [
    "unordered",
    [
      {
        "ms": 500
      },
      {
        "ms": 100
      }
    ],
    "invalid"
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
