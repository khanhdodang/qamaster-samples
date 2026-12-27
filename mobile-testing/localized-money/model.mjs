// Original synthetic BookCart testing oracle for lesson 695. No native app or external service.
export function displayMoney(minor, currency, locale) {
  if (
    !Number.isSafeInteger(minor) ||
    minor < 0 ||
    !['USD', 'VND'].includes(currency) ||
    !['en-US', 'vi-VN'].includes(locale)
  )
    throw Error('invalid money');
  const divisor = currency === 'USD' ? 100 : 1;
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency });
  return {
    minor,
    currency,
    parts: format.formatToParts(minor / divisor),
    text: format.format(minor / divisor),
  };
}
