import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "distinct",
    [
      {
        "id": "a",
        "device": "em1",
        "platform": "Android",
        "systemPort": 8201
      },
      {
        "id": "b",
        "device": "sim1",
        "platform": "iOS",
        "wdaLocalPort": 8101
      }
    ],
    []
  ],
  [
    "collision",
    [
      {
        "id": "a",
        "device": "em1",
        "platform": "Android",
        "systemPort": 8201
      },
      {
        "id": "b",
        "device": "em2",
        "platform": "Android",
        "systemPort": 8201
      }
    ],
    [
      "b:systemPort"
    ]
  ],
  [
    "device duplicate",
    [
      {
        "id": "a",
        "device": "em1",
        "platform": "Android",
        "systemPort": 8201
      },
      {
        "id": "b",
        "device": "em1",
        "platform": "Android",
        "systemPort": 8202
      }
    ],
    [
      "b:device"
    ]
  ],
  [
    "bad port",
    [
      {
        "id": "a",
        "device": "sim1",
        "platform": "iOS",
        "wdaLocalPort": 0
      }
    ],
    [
      "a:wdaLocalPort"
    ]
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
