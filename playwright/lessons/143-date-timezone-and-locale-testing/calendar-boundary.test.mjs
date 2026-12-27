import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localDay, sameDay } from './calendar-boundary.mjs';
test('one UTC instant crosses the business date in Vietnam', () => {
  assert.equal(localDay('2025-12-31T17:00:00Z', 'UTC'), '2025-12-31');
  assert.equal(localDay('2025-12-31T17:00:00Z', 'Asia/Ho_Chi_Minh'), '2026-01-01');
});
test('one second either side of local midnight', () => {
  assert.equal(sameDay('2025-12-31T16:59:59Z', '2025-12-31T17:00:00Z', 'Asia/Ho_Chi_Minh'), false);
});
test('numeric offset and UTC represent the same instant', () => {
  assert.equal(
    sameDay('2026-01-01T00:00:00+07:00', '2025-12-31T17:00:00Z', 'Asia/Ho_Chi_Minh'),
    true,
  );
});
test('locale does not change calendar date for same zone', () => {
  for (const locale of ['en-US', 'vi-VN', 'ja-JP', 'ar-EG']) {
    assert.equal(localDay('2026-01-01T00:00:00Z', 'UTC', locale), '2026-01-01');
  }
});
test('New York local day is 23 hours across spring transition', () => {
  const zone = 'America/New_York';
  assert.equal(localDay('2026-03-08T05:00:00Z', zone), '2026-03-08');
  assert.equal(localDay('2026-03-09T03:59:59Z', zone), '2026-03-08');
  assert.equal(localDay('2026-03-09T04:00:00Z', zone), '2026-03-09');
  assert.equal(
    (Date.parse('2026-03-09T04:00:00Z') - Date.parse('2026-03-08T05:00:00Z')) / 3600000,
    23,
  );
});
test('New York local day is 25 hours across autumn transition', () => {
  const zone = 'America/New_York';
  assert.equal(localDay('2026-11-01T04:00:00Z', zone), '2026-11-01');
  assert.equal(localDay('2026-11-02T04:59:59Z', zone), '2026-11-01');
  assert.equal(localDay('2026-11-02T05:00:00Z', zone), '2026-11-02');
  assert.equal(
    (Date.parse('2026-11-02T05:00:00Z') - Date.parse('2026-11-01T04:00:00Z')) / 3600000,
    25,
  );
});
test('reject ambiguous local timestamp and invalid zone', () => {
  assert.throws(() => localDay('2026-01-01T00:00:00', 'UTC'), /Explicit/);
  assert.throws(() => localDay('2026-01-01T00:00:00Z', 'Mars/Olympus'), RangeError);
});
test('leap day remains a distinct local calendar day', () => {
  assert.equal(localDay('2028-02-29T12:00:00Z', 'UTC'), '2028-02-29');
});
