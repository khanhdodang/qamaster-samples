import { buildSchema, graphql, GraphQLError } from 'graphql';
export const schema = buildSchema(`
  type Book { id: ID!, title: String!, author: String!, recommendations: [Book!] }
  type Edge { cursor: String!, node: Book! }
  type PageInfo { endCursor: String, hasNextPage: Boolean! }
  type Connection { edges: [Edge!]!, pageInfo: PageInfo! }
  type Query { book(id: ID!): Book, books(first: Int!, after: String): Connection! }
`);
const records = [
  { id: 'B1', title: 'Sample Book', author: 'A. Reader', cursor: 'opaque-a' },
  { id: 'B2', title: 'Second Book', author: 'B. Reader', cursor: 'opaque-b' },
  { id: 'B3', title: 'Third Book', author: 'C. Reader', cursor: 'opaque-c' },
];
const view = (record, fault) => ({
  id: record.id,
  title: () => {
    if (fault === 'title')
      throw new GraphQLError('Title unavailable', { extensions: { code: 'TITLE_UNAVAILABLE' } });
    return record.title;
  },
  author: record.author,
  recommendations: () => {
    if (fault === 'recommendations')
      throw new GraphQLError('Recommendations unavailable', {
        extensions: { code: 'RECOMMENDATIONS_UNAVAILABLE' },
      });
    return [];
  },
});
export function execute({ query, operationName, variables }, fault) {
  const rootValue = {
    book: ({ id }) => {
      const found = records.find((r) => r.id === id);
      return found ? view(found, fault) : null;
    },
    books: ({ first, after }) => {
      if (first < 1 || first > 2)
        throw new GraphQLError('Page size must be 1 or 2', {
          extensions: { code: 'INVALID_PAGE_SIZE' },
        });
      const previous = after == null ? -1 : records.findIndex((r) => r.cursor === after);
      if (after != null && previous === -1)
        throw new GraphQLError('Unknown cursor', { extensions: { code: 'INVALID_CURSOR' } });
      const start = previous + 1,
        page = records.slice(start, start + first);
      return {
        edges: page.map((r) => ({ cursor: r.cursor, node: view(r, fault) })),
        pageInfo: {
          endCursor: page.at(-1)?.cursor ?? null,
          hasNextPage: start + page.length < records.length,
        },
      };
    },
  };
  return graphql({ schema, source: query, operationName, variableValues: variables, rootValue });
}
