// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ frames, memory }) {
  if (
    ![frames, memory].every(
      (a) => Array.isArray(a) && a.length >= 3 && a.every((n) => Number.isFinite(n) && n >= 0),
    )
  )
    return ['insufficient'];
  const s = [...frames].sort((a, b) => a - b),
    m = Math.floor(s.length / 2);
  const median = s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  return [
    ...(median > 16 ? ['frame'] : []),
    ...(Math.max(...memory) > 180 ? ['peak'] : []),
    ...(memory.at(-1) - memory[0] > 20 ? ['growth'] : []),
  ];
}
