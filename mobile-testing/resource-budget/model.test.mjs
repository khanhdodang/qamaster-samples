import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "boundary passes",
    {
      "frames": [
        12,
        16,
        30
      ],
      "memory": [
        150,
        160,
        170
      ]
    },
    []
  ],
  [
    "growth fails",
    {
      "frames": [
        12,
        16,
        30
      ],
      "memory": [
        150,
        160,
        171
      ]
    },
    [
      "growth"
    ]
  ],
  [
    "both independent metrics",
    {
      "frames": [
        17,
        18,
        19
      ],
      "memory": [
        180,
        181,
        180
      ]
    },
    [
      "frame",
      "peak"
    ]
  ],
  [
    "insufficient",
    {
      "frames": [
        12
      ],
      "memory": [
        150
      ]
    },
    [
      "insufficient"
    ]
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
