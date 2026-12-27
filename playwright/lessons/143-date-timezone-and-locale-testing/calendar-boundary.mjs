// Compare calendar dates in a named zone, never the host's implicit timezone.
export function localDay(instant, timeZone, locale = 'en-GB') {
  if (typeof instant !== 'string' || !/(Z|[+-]\d{2}:\d{2})$/.test(instant)) {
    throw new RangeError('Explicit UTC or numeric offset required');
  }
  const date = new Date(instant);
  if (!Number.isFinite(date.getTime())) throw new RangeError('Invalid instant');
  const parts = new Intl.DateTimeFormat(locale, {
    timeZone,
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  return ['year', 'month', 'day'].map((type) => parts.find((p) => p.type === type).value).join('-');
}
export function sameDay(instantA, instantB, timeZone) {
  return localDay(instantA, timeZone) === localDay(instantB, timeZone);
}
