import test from 'node:test';
import assert from 'node:assert/strict';
import { displayMoney } from './model.mjs';
const fraction = (result) => result.parts.find((x) => x.type === 'fraction')?.value;
test('USD minor units keep two digits in both locales', () => {
  for (const locale of ['en-US', 'vi-VN']) {
    const m = displayMoney(1250, 'USD', locale);
    assert.equal(m.minor, 1250);
    assert.equal(m.currency, 'USD');
    assert.equal(fraction(m), '50');
  }
});
test('VND keeps integer amount and no fraction', () => {
  const m = displayMoney(1250, 'VND', 'vi-VN');
  assert.equal(m.minor, 1250);
  assert.equal(fraction(m), undefined);
  assert.equal(
    m.parts
      .filter((p) => p.type === 'integer')
      .map((p) => p.value)
      .join(''),
    '1250',
  );
});
test('one minor unit differs by currency', () => {
  assert.equal(fraction(displayMoney(1, 'USD', 'en-US')), '01');
  assert.equal(fraction(displayMoney(1, 'VND', 'en-US')), undefined);
});
test('invalid money is rejected', () => {
  assert.throws(() => displayMoney(1.5, 'USD', 'en-US'));
  assert.throws(() => displayMoney(1, 'EUR', 'en-US'));
  assert.throws(() => displayMoney(-1, 'VND', 'vi-VN'));
});
