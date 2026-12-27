export function gate({ p95, rps, errorRate }) {
  if (
    ![p95, rps, errorRate].every(Number.isFinite) ||
    p95 < 0 ||
    rps < 0 ||
    errorRate < 0 ||
    errorRate > 1
  )
    return false;
  return p95 <= 800 && rps >= 250 && errorRate <= 0.01;
}
