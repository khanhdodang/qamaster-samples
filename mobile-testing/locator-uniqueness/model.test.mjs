import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "localized",
    {
      "id": "checkout",
      "elements": [
        {
          "id": "checkout",
          "label": "Thanh toán",
          "visible": true,
          "enabled": true
        }
      ]
    },
    "ready"
  ],
  [
    "missing",
    {
      "id": "checkout",
      "elements": [
        {
          "id": "cart",
          "visible": true,
          "enabled": true
        }
      ]
    },
    "missing"
  ],
  [
    "duplicate",
    {
      "id": "checkout",
      "elements": [
        {
          "id": "checkout",
          "visible": true,
          "enabled": true
        },
        {
          "id": "checkout",
          "visible": false,
          "enabled": true
        }
      ]
    },
    "duplicate"
  ],
  [
    "disabled",
    {
      "id": "checkout",
      "elements": [
        {
          "id": "checkout",
          "visible": true,
          "enabled": false
        }
      ]
    },
    "not-interactable"
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
