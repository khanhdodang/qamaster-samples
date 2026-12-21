import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "complete",
    {
      "goal": "cart",
      "device": "tablet",
      "risks": [
        "rotation"
      ],
      "notes": [
        "cart retained"
      ],
      "minutes": 30,
      "wrap": "completed"
    },
    "completed"
  ],
  [
    "blocked",
    {
      "goal": "sync",
      "device": "emulator",
      "risks": [
        "offline"
      ],
      "notes": [
        "fixture unavailable"
      ],
      "minutes": 10,
      "wrap": "blocked"
    },
    "blocked"
  ],
  [
    "over budget",
    {
      "goal": "cart",
      "device": "tablet",
      "risks": [
        "rotation"
      ],
      "notes": [
        "cart retained"
      ],
      "minutes": 31,
      "wrap": "completed"
    },
    "invalid"
  ],
  [
    "no notes",
    {
      "goal": "cart",
      "device": "tablet",
      "risks": [
        "rotation"
      ],
      "notes": [],
      "minutes": 20,
      "wrap": "completed"
    },
    "invalid"
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
