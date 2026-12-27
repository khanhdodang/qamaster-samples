// A strict coverage gate for normalized shard manifests. No browser or npm deps.
export function checkCoverage(expected, manifests) {
  const errors = [];
  const expectedIds = new Set(expected.ids);
  if (!expectedIds.size || expectedIds.size !== expected.ids.length) {
    throw new Error('Expected inventory must contain unique test IDs');
  }
  if (!Number.isInteger(expected.total) || expected.total < 1 || !expected.revision) {
    throw new Error('Expected revision and positive shard count are required');
  }
  const shards = new Set(),
    tests = new Set();
  for (const manifest of manifests) {
    if (manifest.revision !== expected.revision) {
      errors.push('revision mismatch: ' + manifest.index);
      continue;
    }
    if (
      manifest.total !== expected.total ||
      !Number.isInteger(manifest.index) ||
      manifest.index < 1 ||
      manifest.index > expected.total
    ) {
      errors.push('invalid shard: ' + manifest.index);
      continue;
    }
    if (shards.has(manifest.index)) errors.push('duplicate shard: ' + manifest.index);
    shards.add(manifest.index);
    for (const result of manifest.results) {
      if (!expectedIds.has(result.id)) errors.push('unexpected test: ' + result.id);
      if (tests.has(result.id)) errors.push('duplicate test: ' + result.id);
      tests.add(result.id);
      if (result.status !== 'passed') errors.push(result.status + ': ' + result.id);
    }
  }
  for (let i = 1; i <= expected.total; i++) {
    if (!shards.has(i)) errors.push('missing shard: ' + i);
  }
  for (const id of expectedIds) {
    if (!tests.has(id)) errors.push('missing test: ' + id);
  }
  return { ok: errors.length === 0, errors };
}
