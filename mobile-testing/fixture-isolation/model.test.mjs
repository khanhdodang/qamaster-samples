import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "isolate",
    {
      "workers": [
        "w1",
        "w2"
      ],
      "records": [
        {
          "owner": "w1",
          "id": "cart"
        },
        {
          "owner": "w2",
          "id": "cart"
        }
      ],
      "owner": "w1"
    },
    {
      "deleted": [
        "cart"
      ],
      "kept": [
        "w2/cart"
      ]
    }
  ],
  [
    "unknown",
    {
      "workers": [
        "w1"
      ],
      "records": [
        {
          "owner": "w2",
          "id": "cart"
        }
      ],
      "owner": "w1"
    },
    null
  ],
  [
    "duplicate",
    {
      "workers": [
        "w1"
      ],
      "records": [
        {
          "owner": "w1",
          "id": "cart"
        },
        {
          "owner": "w1",
          "id": "cart"
        }
      ],
      "owner": "w1"
    },
    null
  ],
  [
    "empty own",
    {
      "workers": [
        "w1",
        "w2"
      ],
      "records": [
        {
          "owner": "w2",
          "id": "cart"
        }
      ],
      "owner": "w1"
    },
    {
      "deleted": [],
      "kept": [
        "w2/cart"
      ]
    }
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
