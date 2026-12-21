import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "flaky",
    [
      "fail",
      "pass"
    ],
    "flaky"
  ],
  [
    "reproducible",
    [
      "fail",
      "fail"
    ],
    "reproducible-failure"
  ],
  [
    "infra",
    [
      "infra",
      "infra"
    ],
    "blocked"
  ],
  [
    "stable",
    [
      "pass",
      "pass"
    ],
    "stable-observed"
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
