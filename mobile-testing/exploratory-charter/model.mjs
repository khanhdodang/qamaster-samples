// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate(x) {
  if (
    !x.goal?.trim() ||
    !x.device?.trim() ||
    !x.risks?.some((r) => r.trim()) ||
    !x.notes?.some((n) => n.trim()) ||
    !Number.isFinite(x.minutes) ||
    x.minutes <= 0 ||
    x.minutes > 30 ||
    !['completed', 'blocked'].includes(x.wrap)
  )
    return 'invalid';
  return x.wrap;
}
