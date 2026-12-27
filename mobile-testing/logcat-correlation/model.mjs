// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ pid, rows }) {
  return rows
    .filter((r) => r.pid === pid && ['ERROR', 'WARN'].includes(r.level))
    .map((r) => ({
      time: r.time,
      level: r.level,
      tag: ['Cart', 'Sync'].includes(r.tag) ? r.tag : 'Other',
      code: /^[A-Z_]{1,32}$/.test(r.code) ? r.code : 'UNKNOWN',
    }));
}
