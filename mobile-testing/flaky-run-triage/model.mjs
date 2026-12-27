// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate(runs) {
  if (!runs.length || runs.some((x) => !['pass', 'fail', 'infra'].includes(x))) return 'invalid';
  if (runs.includes('pass') && runs.includes('fail')) return 'flaky';
  if (runs.every((x) => x === 'infra')) return 'blocked';
  if (runs.includes('infra')) return 'inconclusive';
  return runs.includes('fail') ? 'reproducible-failure' : 'stable-observed';
}
