// Inspect mobile diagnostic logs for sensitive values
// Pure local synthetic policy model, not native security evidence.
import assert from 'node:assert/strict';
const forbidden = ['DEMO-PASS', 'demo@example.test', 'DEMO-TOKEN'];
const find = (line) => forbidden.filter((value) => line.includes(value));
assert.deepEqual(find('event=checkout status=200 request=R1'), []);
assert.deepEqual(find('event=retry auth=DEMO-TOKEN'), ['DEMO-TOKEN']);
console.log('PASS: synthetic model 987');
