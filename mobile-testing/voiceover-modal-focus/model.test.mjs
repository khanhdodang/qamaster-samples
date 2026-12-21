import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "pass",
    {
      "openFocus": "Discount code",
      "sequence": [
        "Discount code",
        "Apply",
        "Cancel"
      ],
      "closeFocus": "Apply discount"
    },
    []
  ],
  [
    "background",
    {
      "openFocus": "Discount code",
      "sequence": [
        "Discount code",
        "Apply",
        "Cancel",
        "Cart total"
      ],
      "closeFocus": "Apply discount"
    },
    [
      "containment"
    ]
  ],
  [
    "wrong entry",
    {
      "openFocus": "Apply",
      "sequence": [
        "Discount code",
        "Apply",
        "Cancel"
      ],
      "closeFocus": "Apply discount"
    },
    [
      "entry"
    ]
  ],
  [
    "wrong restore",
    {
      "openFocus": "Discount code",
      "sequence": [
        "Discount code",
        "Apply",
        "Cancel"
      ],
      "closeFocus": "Cart total"
    },
    [
      "restore"
    ]
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
