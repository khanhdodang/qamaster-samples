export function metrics(total, failed, seconds) {
  if (
    !Number.isSafeInteger(total) ||
    !Number.isSafeInteger(failed) ||
    total <= 0 ||
    failed < 0 ||
    failed > total ||
    !Number.isFinite(seconds) ||
    seconds <= 0
  )
    throw Error('Invalid counts');
  return { rps: total / seconds, errorRate: failed / total };
}
