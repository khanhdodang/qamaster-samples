// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate(rows) {
  if (rows.some((r, i) => !Number.isFinite(r.ms) || r.ms < 0 || (i > 0 && r.ms < rows[i - 1].ms)))
    return 'invalid';
  const hit = rows.find((r) => r.ms <= 2000 && r.displayed === true && r.enabled === true);
  return hit ? { readyAt: hit.ms } : 'timeout';
}
