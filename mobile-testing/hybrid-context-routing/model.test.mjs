import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './model.mjs';
const cases = [
  [
    "unique",
    {
      "contexts": [
        "NATIVE_APP",
        "WEBVIEW_com.example.bookcart"
      ]
    },
    {
      "status": "pass",
      "switches": [
        "WEBVIEW_com.example.bookcart",
        "NATIVE_APP"
      ]
    }
  ],
  [
    "missing",
    {
      "contexts": [
        "NATIVE_APP",
        "WEBVIEW_com.example.bookcart.fake"
      ]
    },
    {
      "status": "blocked",
      "switches": []
    }
  ],
  [
    "ambiguous",
    {
      "contexts": [
        "NATIVE_APP",
        "WEBVIEW_com.example.bookcart:1",
        "WEBVIEW_com.example.bookcart:2"
      ]
    },
    {
      "status": "blocked",
      "switches": []
    }
  ],
  [
    "restore after failure",
    {
      "contexts": [
        "NATIVE_APP",
        "WEBVIEW_com.example.bookcart"
      ],
      "checkFails": true
    },
    {
      "status": "failed",
      "switches": [
        "WEBVIEW_com.example.bookcart",
        "NATIVE_APP"
      ]
    }
  ]
];
for(const [name,input,expected] of cases)test(name,async()=>assert.deepEqual(await evaluate(input),expected));
