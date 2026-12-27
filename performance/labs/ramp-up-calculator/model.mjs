export function ramp(start, target, seconds) {
  if (
    ![start, target].every((v) => Number.isSafeInteger(v) && v >= 0) ||
    !Number.isFinite(seconds) ||
    seconds <= 0
  )
    throw Error('Invalid ramp');
  return (target - start) / seconds;
}
