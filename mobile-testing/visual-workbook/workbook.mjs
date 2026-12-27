export function median(values) {
  if (!Array.isArray(values) || !values.length || values.some((v) => !Number.isFinite(v) || v < 0))
    throw new Error('Expected nonnegative measurements');
  const sorted = [...values].sort((a, b) => a - b),
    mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
export function primaryShare(rows) {
  if (
    !rows.length ||
    new Set(rows.map((r) => r.id)).size !== rows.length ||
    rows.some((r) => !Number.isFinite(r.share) || r.share < 0 || r.share > 100) ||
    Math.abs(rows.reduce((sum, r) => sum + r.share, 0) - 100) > 1e-8
  )
    throw new Error('Invalid complete usage distribution');
  return rows.filter((r) => r.primary).reduce((sum, r) => sum + r.share, 0);
}
export function releaseDecision(rows) {
  const required = rows.filter((r) => r.required);
  if (
    !required.length ||
    new Set(rows.map((r) => r.id)).size !== rows.length ||
    rows.some((r) => !['pass', 'fail', 'blocked', 'not-run'].includes(r.status))
  )
    throw new Error('Invalid evidence inventory');
  return required.every((r) => r.status === 'pass') ? 'go' : 'hold';
}
