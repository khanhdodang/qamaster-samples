// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ batches, slots, testMinutes, resetMinutes }) {
  if (
    ![batches, slots, testMinutes, resetMinutes].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    slots === 0 ||
    testMinutes === 0
  )
    return null;
  const waves = Math.ceil(batches / slots);
  return { waves, minutes: waves * (testMinutes + resetMinutes) };
}
