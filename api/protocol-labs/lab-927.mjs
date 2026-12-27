import assert from 'node:assert/strict';
const query =
  'query Books($after: String) { books(first: 2, after: $after) { edges { cursor node { id } } pageInfo { endCursor hasNextPage } } }';
const first = {
  edges: [
    { cursor: 'opaque-a', node: { id: 'B1' } },
    { cursor: 'opaque-b', node: { id: 'B2' } },
  ],
  pageInfo: { endCursor: 'opaque-b', hasNextPage: true },
};
const nextRequest = { query, variables: { after: first.pageInfo.endCursor } };
const second = {
  edges: [{ cursor: 'opaque-c', node: { id: 'B3' } }],
  pageInfo: { endCursor: 'opaque-c', hasNextPage: false },
};
const ids = [...first.edges, ...second.edges].map((x) => x.node.id);
assert.equal(nextRequest.variables.after, 'opaque-b');
assert.deepEqual(ids, ['B1', 'B2', 'B3']);
assert.equal(new Set(ids).size, ids.length);
assert.equal(second.pageInfo.hasNextPage, false);
console.log('PASS 927');
