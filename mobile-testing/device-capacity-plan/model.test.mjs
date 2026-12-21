import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "partial wave",
    {
      "batches": 10,
      "slots": 4,
      "testMinutes": 12,
      "resetMinutes": 3
    },
    {
      "waves": 3,
      "minutes": 45
    }
  ],
  [
    "exact",
    {
      "batches": 10,
      "slots": 5,
      "testMinutes": 12,
      "resetMinutes": 3
    },
    {
      "waves": 2,
      "minutes": 30
    }
  ],
  [
    "zero work",
    {
      "batches": 0,
      "slots": 4,
      "testMinutes": 12,
      "resetMinutes": 3
    },
    {
      "waves": 0,
      "minutes": 0
    }
  ],
  [
    "invalid",
    {
      "batches": 10,
      "slots": 0,
      "testMinutes": 12,
      "resetMinutes": 3
    },
    null
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
