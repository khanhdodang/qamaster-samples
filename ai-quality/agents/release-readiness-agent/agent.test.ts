import test from 'node:test';
import assert from 'node:assert/strict';
import {runProject} from '../runtime.ts';
import {project} from './agent.ts';
const cases=[
  [
    "blocked",
    {
      "build": "B2",
      "evidence": [
        {
          "build": "B2",
          "kind": "smoke",
          "status": "pass"
        },
        {
          "build": "B2",
          "kind": "regression",
          "status": "pass"
        },
        {
          "build": "B1",
          "kind": "privacy",
          "status": "pass"
        }
      ],
      "criticalOpen": [
        "D1"
      ]
    },
    {
      "recommendation": "block",
      "blockers": [
        "privacy:missing",
        "rollback:missing",
        "critical:D1"
      ]
    }
  ],
  [
    "ready",
    {
      "build": "B2",
      "evidence": [
        {
          "build": "B2",
          "kind": "smoke",
          "status": "pass"
        },
        {
          "build": "B2",
          "kind": "regression",
          "status": "pass"
        },
        {
          "build": "B2",
          "kind": "privacy",
          "status": "pass"
        },
        {
          "build": "B2",
          "kind": "rollback",
          "status": "pass"
        }
      ],
      "criticalOpen": []
    },
    {
      "recommendation": "human-review",
      "blockers": []
    }
  ],
  [
    "contradictory",
    {
      "build": "B2",
      "evidence": [
        {
          "build": "B2",
          "kind": "smoke",
          "status": "pass"
        },
        {
          "build": "B2",
          "kind": "smoke",
          "status": "fail"
        }
      ],
      "criticalOpen": []
    },
    {
      "recommendation": "block",
      "blockers": [
        "smoke:failed",
        "regression:missing",
        "privacy:missing",
        "rollback:missing"
      ]
    }
  ]
];
for(const [name,input,expected] of cases)test(String(name),()=>{const a=runProject(project,{input:input as typeof project.fixture});if(expected===null){assert.ok(['blocked','invalid-input'].includes(a.status));assert.deepEqual(a.records,[]);}else{assert.equal(a.status,'approval-required');assert.deepEqual(a.report,expected);assert.deepEqual(a.records,[]);}});
test('approval records only the exact preview and rejects stale hash',()=>{const preview=runProject(project);assert.equal(preview.status,'approval-required');const blocked=runProject(project,{approval:'0'.repeat(64)});assert.equal(blocked.status,'blocked');assert.deepEqual(blocked.records,[]);const committed=runProject(project,{approval:preview.proposal});assert.equal(committed.status,'mock-recorded');assert.equal(committed.records.length,1);assert.deepEqual(committed.records[0].report,preview.report);});
