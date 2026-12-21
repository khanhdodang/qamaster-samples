import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "correct",
    [
      "Address",
      "Delivery",
      "Total",
      "Place order"
    ],
    {
      "missing": [],
      "duplicate": [],
      "order": true
    }
  ],
  [
    "swapped",
    [
      "Delivery",
      "Address",
      "Total",
      "Place order"
    ],
    {
      "missing": [],
      "duplicate": [],
      "order": false
    }
  ],
  [
    "duplicate",
    [
      "Address",
      "Delivery",
      "Total",
      "Total",
      "Place order"
    ],
    {
      "missing": [],
      "duplicate": [
        "Total"
      ],
      "order": false
    }
  ],
  [
    "missing",
    [
      "Address",
      "Total",
      "Place order"
    ],
    {
      "missing": [
        "Delivery"
      ],
      "duplicate": [],
      "order": false
    }
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
