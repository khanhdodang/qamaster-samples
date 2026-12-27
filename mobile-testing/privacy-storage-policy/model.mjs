// Original synthetic BookCart testing oracle for lesson 711. No native app or external service.
const allowed = { preference: 'local', session: 'secure', transient: 'memory' };
export function mayStore(classification, destination) {
  return Object.hasOwn(allowed, classification) && allowed[classification] === destination;
}
export function backupEntries(rows) {
  return rows
    .filter(
      (row) =>
        row.classification === 'preference' &&
        mayStore(row.classification, row.destination) &&
        typeof row.id === 'string',
    )
    .map((row) => ({ id: row.id, classification: row.classification }));
}
