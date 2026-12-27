// Synthetic aligned windows, not production telemetry.
export function evaluate(windows, targets = { p95Ms: 800, minRps: 250, maxErrorPct: 1 }) {
  if (
    !Array.isArray(windows) ||
    !windows.length ||
    ![targets.p95Ms, targets.minRps, targets.maxErrorPct].every(Number.isFinite) ||
    targets.p95Ms < 0 ||
    targets.minRps < 0 ||
    targets.maxErrorPct < 0 ||
    targets.maxErrorPct > 100
  )
    throw Error('Invalid targets/windows');
  const seen = new Set();
  return windows.map((w) => {
    if (
      typeof w.window !== 'string' ||
      !w.window ||
      seen.has(w.window) ||
      ![w.p95Ms, w.rps, w.errorPct, w.serviceCpuPct, w.generatorCpuPct, w.dbPoolWaitMs].every(
        Number.isFinite,
      ) ||
      [w.p95Ms, w.rps, w.errorPct, w.serviceCpuPct, w.generatorCpuPct, w.dbPoolWaitMs].some(
        (n) => n < 0,
      ) ||
      [w.errorPct, w.serviceCpuPct, w.generatorCpuPct].some((n) => n > 100)
    )
      throw Error('Invalid telemetry row');
    seen.add(w.window);
    const failed = [];
    if (w.p95Ms > targets.p95Ms) failed.push('latency');
    if (w.rps < targets.minRps) failed.push('throughput');
    if (w.errorPct > targets.maxErrorPct) failed.push('errors');
    const hypotheses = [];
    if (w.generatorCpuPct >= 90)
      hypotheses.push('validate generator saturation before attributing service bottleneck');
    if (w.serviceCpuPct >= 90) hypotheses.push('inspect service CPU profiles and queueing');
    if (w.dbPoolWaitMs >= 100) hypotheses.push('inspect database pool waits and query timelines');
    return { window: w.window, passed: failed.length === 0, failed, hypotheses };
  });
}
export const synthetic = [
  {
    window: 'steady-1',
    p95Ms: 620,
    rps: 270,
    errorPct: 0.2,
    serviceCpuPct: 65,
    generatorCpuPct: 42,
    dbPoolWaitMs: 12,
  },
  {
    window: 'steady-2',
    p95Ms: 1250,
    rps: 285,
    errorPct: 2.4,
    serviceCpuPct: 92,
    generatorCpuPct: 50,
    dbPoolWaitMs: 180,
  },
  {
    window: 'steady-3',
    p95Ms: 940,
    rps: 210,
    errorPct: 0.4,
    serviceCpuPct: 68,
    generatorCpuPct: 95,
    dbPoolWaitMs: 15,
  },
];
