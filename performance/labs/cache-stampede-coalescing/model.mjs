// When a hot key expires, `concurrent` misses arrive together.
// Without coalescing, each miss calls the database; with single-flight, one call serves all.
export function dbCallsOnExpiry({ concurrent, coalesce }) {
  if (!Number.isInteger(concurrent) || concurrent < 0)
    throw new Error('concurrent must be a non-negative integer');
  if (typeof coalesce !== 'boolean') throw new Error('coalesce must be boolean');
  return concurrent === 0 ? 0 : coalesce ? 1 : concurrent;
}
export function amplification(concurrent, coalesce) {
  return dbCallsOnExpiry({ concurrent, coalesce }) / Math.max(1, concurrent);
}
