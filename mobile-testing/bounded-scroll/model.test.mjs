import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "visible",
    {
      "target": "pay",
      "views": [
        [
          "pay"
        ]
      ]
    },
    {
      "status": "found",
      "swipes": 0
    }
  ],
  [
    "two swipes",
    {
      "target": "pay",
      "views": [
        [
          "a"
        ],
        [
          "b"
        ],
        [
          "pay"
        ]
      ]
    },
    {
      "status": "found",
      "swipes": 2
    }
  ],
  [
    "stuck",
    {
      "target": "pay",
      "views": [
        [
          "a"
        ],
        [
          "a"
        ],
        [
          "pay"
        ]
      ]
    },
    {
      "status": "stuck",
      "swipes": 1
    }
  ],
  [
    "bounded",
    {
      "target": "pay",
      "views": [
        [
          "a"
        ],
        [
          "b"
        ],
        [
          "c"
        ],
        [
          "d"
        ],
        [
          "pay"
        ]
      ]
    },
    {
      "status": "not-found",
      "swipes": 3
    }
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
