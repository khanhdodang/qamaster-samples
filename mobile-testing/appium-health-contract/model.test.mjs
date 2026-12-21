import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "ready",
    {
      "status": 200,
      "body": {
        "value": {
          "ready": true
        }
      }
    },
    "ready"
  ],
  [
    "not ready",
    {
      "status": 200,
      "body": {
        "value": {
          "ready": false
        }
      }
    },
    "not-ready"
  ],
  [
    "server error",
    {
      "status": 503,
      "body": {}
    },
    "http-error"
  ],
  [
    "bad type",
    {
      "status": 200,
      "body": {
        "value": {
          "ready": "true"
        }
      }
    },
    "invalid-status"
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
