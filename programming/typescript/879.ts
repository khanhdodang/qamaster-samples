import assert from 'node:assert/strict';
function probe(statuses: number[]) {
  for (const status of statuses.slice(0, 3)) {
    if (status === 200) return true;
    if (status !== 503) return false;
  }
  return false;
}
assert(probe([503, 200]));
assert(!probe([403, 200]));
assert(!probe([503, 503, 503, 200]));
console.log('PASS 879');
