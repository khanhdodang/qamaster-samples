import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "isolated",
    {
      "environment": "sandbox",
      "workers": [
        "w2",
        "w1"
      ],
      "accounts": [
        "sandbox-2",
        "sandbox-1"
      ]
    },
    {
      "w1": "sandbox-1",
      "w2": "sandbox-2"
    }
  ],
  [
    "too few",
    {
      "environment": "sandbox",
      "workers": [
        "w1",
        "w2"
      ],
      "accounts": [
        "sandbox-1"
      ]
    },
    null
  ],
  [
    "wrong env",
    {
      "environment": "production",
      "workers": [
        "w1"
      ],
      "accounts": [
        "sandbox-1"
      ]
    },
    null
  ],
  [
    "not sandbox",
    {
      "environment": "sandbox",
      "workers": [
        "w1"
      ],
      "accounts": [
        "customer-1"
      ]
    },
    null
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
