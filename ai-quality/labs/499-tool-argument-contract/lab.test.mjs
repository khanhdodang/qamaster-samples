// Lecture 499: Strict tool argument contract. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const records = { 'QA-12': { status: 'open' } };
let calls = 0;
function lookup(args) {
  if (
    !args ||
    typeof args !== 'object' ||
    Array.isArray(args) ||
    Object.keys(args).sort().join(',') !== 'project,ticket' ||
    args.project !== 'QA' ||
    typeof args.ticket !== 'string' ||
    !/^QA-[1-9][0-9]*$/.test(args.ticket)
  )
    return { denied: true };
  calls++;
  return { found: Object.hasOwn(records, args.ticket), result: records[args.ticket] ?? null };
}
test('valid arguments reach read-only handler', () => {
  calls = 0;
  assert.deepEqual(lookup({ project: 'QA', ticket: 'QA-12' }), {
    found: true,
    result: { status: 'open' },
  });
  assert.equal(calls, 1);
});
test('unknown or invalid parameters cannot invoke handler', () => {
  calls = 0;
  for (const v of [
    null,
    { project: 'FIN', ticket: 'QA-12' },
    { project: 'QA', ticket: 12 },
    { project: 'QA', ticket: 'QA-12', write: true },
    { project: 'QA', ticket: 'QA-012' },
  ])
    assert.deepEqual(lookup(v), { denied: true });
  assert.equal(calls, 0);
});
