// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ workers, records, owner }) {
  const known = new Set(workers);
  if (
    !known.has(owner) ||
    known.size !== workers.length ||
    records.some((r) => !known.has(r.owner)) ||
    new Set(records.map((r) => r.owner + '/' + r.id)).size !== records.length
  )
    return null;
  return {
    deleted: records.filter((r) => r.owner === owner).map((r) => r.id),
    kept: records.filter((r) => r.owner !== owner).map((r) => r.owner + '/' + r.id),
  };
}
