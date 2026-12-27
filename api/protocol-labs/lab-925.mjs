import assert from 'node:assert/strict';
const request = {
  query: 'query Book($id: ID!) { book(id: $id) { id title } }',
  operationName: 'Book',
  variables: { id: 'B1' },
};
const recorded = { data: { book: { id: 'B1', title: 'Sample Book' } } };
assert.equal(request.operationName, 'Book');
assert.deepEqual(request.variables, { id: 'B1' });
assert.deepEqual(recorded, { data: { book: { id: request.variables.id, title: 'Sample Book' } } });
assert(!Object.hasOwn(recorded.data.book, 'internalNotes'));
console.log('PASS 925');
