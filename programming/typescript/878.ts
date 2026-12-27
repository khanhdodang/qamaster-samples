import assert from 'node:assert/strict';
const events: string[] = [];
async function create() {
  await Promise.resolve();
  events.push('created');
}
await create();
events.push('checked');
assert.deepEqual(events, ['created', 'checked']);
console.log('PASS 878');
