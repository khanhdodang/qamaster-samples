// Original synthetic BookCart testing oracle for lesson 708. No native app or external service.
export function report(rows, runId) {
  if (typeof runId !== 'string' || !/^R\d+$/.test(runId)) throw Error('invalid run');
  const selected = rows.filter((row) => row.runId === runId);
  const seen = new Set();
  return selected
    .map((row) => {
      if (
        typeof row.eventId !== 'string' ||
        !/^E\d+$/.test(row.eventId) ||
        seen.has(row.eventId) ||
        !Number.isFinite(row.timeMs) ||
        row.timeMs < 0 ||
        !['pass', 'fail', 'pending'].includes(row.result)
      )
        throw Error('invalid event');
      seen.add(row.eventId);
      return { runId, eventId: row.eventId, timeMs: row.timeMs, result: row.result };
    })
    .sort((a, b) => a.timeMs - b.timeMs || a.eventId.localeCompare(b.eventId));
}
