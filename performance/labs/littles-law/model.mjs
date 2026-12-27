export function inFlight(rate, seconds) {
  if (![rate, seconds].every((v) => Number.isFinite(v) && v >= 0)) throw Error('Invalid inputs');
  const result = rate * seconds;
  if (!Number.isFinite(result)) throw Error('Overflow');
  return result;
}
