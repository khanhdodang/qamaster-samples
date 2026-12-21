import test from 'node:test';
import assert from 'node:assert/strict';
import {runProject} from '../runtime.ts';
import {project} from './agent.ts';
const cases=[
  [
    "transitive",
    {
      "components": [
        "catalog",
        "cart",
        "checkout",
        "login"
      ],
      "edges": [
        [
          "catalog",
          "cart"
        ],
        [
          "cart",
          "checkout"
        ]
      ],
      "changed": [
        "catalog"
      ],
      "tests": [
        {
          "id": "T1",
          "component": "catalog",
          "smoke": false
        },
        {
          "id": "T2",
          "component": "cart",
          "smoke": false
        },
        {
          "id": "T3",
          "component": "checkout",
          "smoke": false
        },
        {
          "id": "T4",
          "component": "login",
          "smoke": true
        }
      ]
    },
    {
      "affected": [
        "cart",
        "catalog",
        "checkout"
      ],
      "selected": [
        "T1",
        "T2",
        "T3",
        "T4"
      ]
    }
  ],
  [
    "cycle",
    {
      "components": [
        "x",
        "y"
      ],
      "edges": [
        [
          "x",
          "y"
        ],
        [
          "y",
          "x"
        ]
      ],
      "changed": [
        "x"
      ],
      "tests": [
        {
          "id": "T1",
          "component": "y",
          "smoke": false
        }
      ]
    },
    {
      "affected": [
        "x",
        "y"
      ],
      "selected": [
        "T1"
      ]
    }
  ],
  [
    "unknown",
    {
      "components": [
        "x"
      ],
      "edges": [],
      "changed": [
        "y"
      ],
      "tests": []
    },
    null
  ]
];
for(const [name,input,expected] of cases)test(String(name),()=>{const a=runProject(project,{input:input as typeof project.fixture});if(expected===null){assert.ok(['blocked','invalid-input'].includes(a.status));assert.deepEqual(a.records,[]);}else{assert.equal(a.status,'approval-required');assert.deepEqual(a.report,expected);assert.deepEqual(a.records,[]);}});
test('approval records only the exact preview and rejects stale hash',()=>{const preview=runProject(project);assert.equal(preview.status,'approval-required');const blocked=runProject(project,{approval:'0'.repeat(64)});assert.equal(blocked.status,'blocked');assert.deepEqual(blocked.records,[]);const committed=runProject(project,{approval:preview.proposal});assert.equal(committed.status,'mock-recorded');assert.equal(committed.records.length,1);assert.deepEqual(committed.records[0].report,preview.report);});
