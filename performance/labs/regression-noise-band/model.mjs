// A candidate is a regression only when every candidate run is above the baseline band
// AND above the minimum relative increase. One noisy run is not enough (persistence).
export function isRegression({ baseline, candidate, minRelativeIncrease = 0.1 }) {
  if (!baseline.length || !candidate.length) throw new Error('need baseline and candidate runs');
  const mean = baseline.reduce((s, v) => s + v, 0) / baseline.length;
  const bandTop = Math.max(...baseline);
  const floor = Math.max(bandTop, mean * (1 + minRelativeIncrease));
  return candidate.every((v) => v > floor);
}
