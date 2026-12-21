import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "pass",
    {},
    {
      "result": "pass",
      "closed": 1,
      "cleanup": "closed"
    }
  ],
  [
    "test fail",
    {
      "testFails": true
    },
    {
      "result": "test-failed",
      "closed": 1,
      "cleanup": "closed"
    }
  ],
  [
    "create fail",
    {
      "createFails": true
    },
    {
      "result": "create-failed",
      "closed": 0,
      "cleanup": "not-needed"
    }
  ],
  [
    "close fail",
    {
      "testFails": true,
      "closeFails": true
    },
    {
      "result": "test-failed",
      "closed": 1,
      "cleanup": "failed"
    }
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
