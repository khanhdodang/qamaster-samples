export function allocate(total, weights) {
  if (
    !Number.isSafeInteger(total) ||
    total < 0 ||
    !weights.length ||
    weights.some((w) => !Number.isSafeInteger(w) || w < 0) ||
    weights.reduce((a, b) => a + b, 0) !== 100
  )
    throw Error('Invalid mix');
  const exact = weights.map((w) => (total * w) / 100);
  const counts = exact.map(Math.floor);
  const order = exact
    .map((v, i) => ({ i, f: v - counts[i] }))
    .sort((a, b) => b.f - a.f || a.i - b.i);
  let left = total - counts.reduce((a, b) => a + b, 0);
  for (let j = 0; j < left; j++) counts[order[j].i]++;
  return counts;
}
