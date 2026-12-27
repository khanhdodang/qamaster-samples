// Lecture 796: Bounded structured JSON retries. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
const fence = String.fromCharCode(96).repeat(3);
function parse(raw) {
  const text = raw.trim();
  const wrapped = text.match(
    new RegExp('^' + fence + '(?:json)?\\s*\\n([\\s\\S]*?)\\n' + fence + '$'),
  );
  const o = JSON.parse(wrapped ? wrapped[1] : text);
  if (
    !o ||
    typeof o !== 'object' ||
    Array.isArray(o) ||
    typeof o.title !== 'string' ||
    !o.title.trim() ||
    !['low', 'medium', 'high'].includes(o.severity) ||
    !Array.isArray(o.steps) ||
    !o.steps.length ||
    o.steps.some((x) => typeof x !== 'string') ||
    (Object.hasOwn(o, 'expected') && typeof o.expected !== 'string')
  )
    throw Error('invalid fields');
  return o;
}
function retry(replies, max = 3) {
  let calls = 0;
  for (const r of replies.slice(0, max)) {
    calls++;
    try {
      return { calls, report: parse(r) };
    } catch {}
  }
  throw Error('no valid reply after ' + calls + ' attempts');
}
const good = {
  title: 'Coupon remains',
  severity: 'high',
  steps: ['Add', 'Remove'],
  expected: 'Discount cleared',
};
test('invalid prose then well-formed fenced reply succeeds', () =>
  assert.deepEqual(
    retry(['Here is a draft', fence + 'json\n' + JSON.stringify(good) + '\n' + fence]),
    { calls: 2, report: good },
  ));
test('wrong type, optional expected and bounded exhaustion', () => {
  assert.throws(() => parse(JSON.stringify({ ...good, steps: 'Add' })), /invalid fields/);
  assert.throws(() => parse(JSON.stringify({ ...good, expected: 0 })), /invalid fields/);
  assert.throws(() => retry(['{', 'bad', 'null', JSON.stringify(good)]), /3 attempts/);
});
