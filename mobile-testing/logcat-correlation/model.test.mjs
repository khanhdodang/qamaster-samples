import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "filter and redact",
    {
      "pid": 42,
      "rows": [
        {
          "pid": 42,
          "time": 1,
          "level": "ERROR",
          "tag": "Cart",
          "code": "ORDER_FAIL",
          "message": "synthetic private value"
        },
        {
          "pid": 7,
          "time": 2,
          "level": "ERROR",
          "tag": "Cart",
          "code": "ERR"
        }
      ]
    },
    [
      {
        "time": 1,
        "level": "ERROR",
        "tag": "Cart",
        "code": "ORDER_FAIL"
      }
    ]
  ],
  [
    "ignore info",
    {
      "pid": 42,
      "rows": [
        {
          "pid": 42,
          "time": 1,
          "level": "INFO",
          "tag": "Cart",
          "code": "OK"
        }
      ]
    },
    []
  ],
  [
    "unknown safe fields",
    {
      "pid": 42,
      "rows": [
        {
          "pid": 42,
          "time": 2,
          "level": "WARN",
          "tag": "user text",
          "code": "value 12"
        }
      ]
    },
    [
      {
        "time": 2,
        "level": "WARN",
        "tag": "Other",
        "code": "UNKNOWN"
      }
    ]
  ],
  [
    "empty",
    {
      "pid": 42,
      "rows": []
    },
    []
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
