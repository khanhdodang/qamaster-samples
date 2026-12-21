import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "pass report",
    {
      "run": "r1",
      "device": "em1",
      "result": "pass",
      "artifacts": [
        {
          "kind": "report",
          "run": "r1",
          "device": "em1",
          "redacted": true,
          "file": "report.xml"
        }
      ]
    },
    []
  ],
  [
    "failed missing",
    {
      "run": "r1",
      "device": "em1",
      "result": "fail",
      "artifacts": [
        {
          "kind": "report",
          "run": "r1",
          "device": "em1",
          "redacted": true,
          "file": "report.xml"
        }
      ]
    },
    [
      "driver-log",
      "screenshot"
    ]
  ],
  [
    "foreign",
    {
      "run": "r1",
      "device": "em1",
      "result": "fail",
      "artifacts": [
        {
          "kind": "report",
          "run": "r2",
          "device": "em1",
          "redacted": true,
          "file": "report.xml"
        }
      ]
    },
    [
      "report",
      "driver-log",
      "screenshot"
    ]
  ],
  [
    "unsafe or unredacted",
    {
      "run": "r1",
      "device": "em1",
      "result": "fail",
      "artifacts": [
        {
          "kind": "report",
          "run": "r1",
          "device": "em1",
          "redacted": false,
          "file": "report.xml"
        },
        {
          "kind": "driver-log",
          "run": "r1",
          "device": "em1",
          "redacted": true,
          "file": "../log.txt"
        },
        {
          "kind": "screenshot",
          "run": "r1",
          "device": "em1",
          "redacted": true,
          "file": "shot.png"
        }
      ]
    },
    [
      "report",
      "driver-log"
    ]
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
