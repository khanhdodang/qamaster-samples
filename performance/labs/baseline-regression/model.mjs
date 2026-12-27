export function compare(baseline, current, maxIncreasePct) {
  if (
    !Number.isFinite(baseline) ||
    baseline <= 0 ||
    !Number.isFinite(current) ||
    current < 0 ||
    !Number.isFinite(maxIncreasePct) ||
    maxIncreasePct < 0
  )
    throw Error('Invalid comparison');
  const changePct = ((current - baseline) / baseline) * 100;
  if (!Number.isFinite(changePct)) throw Error('Overflow');
  return { changePct, pass: changePct <= maxIncreasePct };
}
