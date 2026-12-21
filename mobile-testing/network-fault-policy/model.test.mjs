import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "recovered",
    [
      "offline",
      "success"
    ],
    {
      "result": "success",
      "references": [
        "demo-order-1",
        "demo-order-1"
      ]
    }
  ],
  [
    "validation",
    [
      "validation",
      "success"
    ],
    {
      "result": "rejected",
      "references": [
        "demo-order-1"
      ]
    }
  ],
  [
    "bounded",
    [
      "timeout",
      "timeout",
      "offline",
      "success"
    ],
    {
      "result": "exhausted",
      "references": [
        "demo-order-1",
        "demo-order-1",
        "demo-order-1"
      ]
    }
  ],
  [
    "first success",
    [
      "success",
      "timeout"
    ],
    {
      "result": "success",
      "references": [
        "demo-order-1"
      ]
    }
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
