import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "score and mandatory",
    [
      {
        "id": "payment",
        "impact": 2,
        "likelihood": 2
      },
      {
        "id": "sync",
        "impact": 4,
        "likelihood": 3
      },
      {
        "id": "search",
        "impact": 2,
        "likelihood": 3
      }
    ],
    [
      "sync",
      "payment"
    ]
  ],
  [
    "exact threshold",
    [
      {
        "id": "cart",
        "impact": 3,
        "likelihood": 4
      }
    ],
    [
      "cart"
    ]
  ],
  [
    "tie stable",
    [
      {
        "id": "b",
        "impact": 4,
        "likelihood": 4
      },
      {
        "id": "a",
        "impact": 4,
        "likelihood": 4
      }
    ],
    [
      "a",
      "b"
    ]
  ],
  [
    "invalid score",
    [
      {
        "id": "x",
        "impact": 0,
        "likelihood": 5
      }
    ],
    "invalid"
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
