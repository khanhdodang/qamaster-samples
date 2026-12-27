// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate(rows) {
  if (
    rows.some(
      (r) => ![r.impact, r.likelihood].every((n) => Number.isInteger(n) && n >= 1 && n <= 5),
    )
  )
    return 'invalid';
  return rows
    .map((r) => ({ ...r, score: r.impact * r.likelihood }))
    .filter((r) => r.score >= 12 || r.id === 'payment')
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    .map((r) => r.id);
}
