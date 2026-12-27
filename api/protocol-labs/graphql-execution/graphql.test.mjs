import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execute } from './schema.mjs';
const run = async (query, variables, operationName = 'Book', fault) =>
  JSON.parse(JSON.stringify(await execute({ query, variables, operationName }, fault)));
const book = 'query Book($id: ID!) { book(id: $id) { id title } }';
const pages =
  'query Books($first: Int!, $after: String) { books(first: $first, after: $after) { edges { cursor node { id } } pageInfo { endCursor hasNextPage } } }';

test('925 executes named operation and returns exact selection, not all model fields', async () => {
  assert.deepEqual(await run(book, { id: 'B1' }), {
    data: { book: { id: 'B1', title: 'Sample Book' } },
  });
  assert.deepEqual(await run('query Book($id: ID!) { book(id: $id) { author } }', { id: 'B1' }), {
    data: { book: { author: 'A. Reader' } },
  });
});
test('925 rejects missing required variable before resolver and never returns data', async () => {
  const r = await run(book, {});
  assert(!Object.hasOwn(r, 'data'));
  assert.equal(r.errors.length, 1);
  assert.match(r.errors[0].message, /Variable "\$id".*was not provided/);
  assert(Object.hasOwn(r.errors[0], 'locations'));
});
test('925 rejects unknown field and wrong operation separately', async () => {
  const r = await run('query Book($id: ID!) { book(id: $id) { internalNotes } }', { id: 'B1' });
  assert(!Object.hasOwn(r, 'data'));
  assert.match(r.errors[0].message, /Cannot query field "internalNotes"/);
  const unknown = await run(book, { id: 'B1' }, 'Wrong');
  assert(!Object.hasOwn(unknown, 'data'));
  assert.match(unknown.errors[0].message, /Unknown operation named "Wrong"/);
});
test('925 unknown book is valid nullable data, not a validation error', async () => {
  assert.deepEqual(await run(book, { id: 'missing' }), { data: { book: null } });
});
test('926 actual resolver failure retains data and reports precise error path', async () => {
  const q = 'query Book($id: ID!) { book(id: $id) { id recommendations { id } } }';
  const ok = await run(q, { id: 'B1' });
  assert.deepEqual(ok, { data: { book: { id: 'B1', recommendations: [] } } });
  const r = await run(q, { id: 'B1' }, 'Book', 'recommendations');
  assert.deepEqual(r.data, { book: { id: 'B1', recommendations: null } });
  assert.equal(r.errors.length, 1);
  assert.deepEqual(r.errors[0].path, ['book', 'recommendations']);
  assert.equal(r.errors[0].extensions.code, 'RECOMMENDATIONS_UNAVAILABLE');
});
test('926 requested non-null child failure propagates to nullable parent', async () => {
  const r = await run(book, { id: 'B1' }, 'Book', 'title');
  assert.deepEqual(r.data, { book: null });
  assert.equal(r.errors.length, 1);
  assert.deepEqual(r.errors[0].path, ['book', 'title']);
  assert.equal(r.errors[0].extensions.code, 'TITLE_UNAVAILABLE');
  const q = 'query Book($id: ID!) { book(id: $id) { id recommendations { id } } }';
  // Compare a pre-execution validation error against the field resolver failure.
  const invalid = await run(q, {});
  assert(!Object.hasOwn(invalid, 'data'));
  assert(!Object.hasOwn(invalid.errors[0], 'path'));
});
test('927 uses returned cursor and visits unique stable snapshot without overlap', async () => {
  const first = await run(pages, { first: 2, after: null }, 'Books');
  assert(!first.errors);
  const p1 = first.data.books;
  assert.deepEqual(
    p1.edges.map((e) => e.node.id),
    ['B1', 'B2'],
  );
  assert.equal(p1.pageInfo.hasNextPage, true);
  assert.equal(p1.pageInfo.endCursor, p1.edges.at(-1).cursor);
  const second = await run(pages, { first: 2, after: p1.pageInfo.endCursor }, 'Books');
  assert(!second.errors);
  const p2 = second.data.books;
  assert.deepEqual(
    p2.edges.map((e) => e.node.id),
    ['B3'],
  );
  assert.equal(p2.pageInfo.hasNextPage, false);
  const ids = [...p1.edges, ...p2.edges].map((e) => e.node.id);
  assert.deepEqual(ids, ['B1', 'B2', 'B3']);
  assert.equal(ids.length, new Set(ids).size);
  assert.equal(p2.pageInfo.endCursor, p2.edges.at(-1).cursor);
});
test('927 invalid cursor fails and cannot silently reset to first page', async () => {
  const r = await run(pages, { first: 2, after: '0' }, 'Books');
  assert.equal(r.data, null);
  assert.equal(r.errors[0].extensions.code, 'INVALID_CURSOR');
  assert.deepEqual(r.errors[0].path, ['books']);
});
test('927 page-size boundaries and empty tail have explicit expectations', async () => {
  for (const first of [0, 3]) {
    const r = await run(pages, { first }, 'Books');
    assert.equal(r.data, null);
    assert.equal(r.errors[0].extensions.code, 'INVALID_PAGE_SIZE');
  }
  const r = await run(pages, { first: 1, after: 'opaque-c' }, 'Books');
  assert.deepEqual(r, {
    data: { books: { edges: [], pageInfo: { endCursor: null, hasNextPage: false } } },
  });
});
