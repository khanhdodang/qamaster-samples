export function volume(rate, seconds, bytesPerRecord) {
  if (![rate, seconds, bytesPerRecord].every((v) => Number.isSafeInteger(v) && v >= 0))
    throw Error('Invalid inputs');
  const records = rate * seconds,
    bytes = records * bytesPerRecord;
  if (!Number.isSafeInteger(records) || !Number.isSafeInteger(bytes)) throw Error('Overflow');
  return { records, bytes };
}
