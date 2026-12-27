import assert from 'node:assert/strict';
const response = {
  httpStatus: 200,
  body: {
    data: { book: { id: 'B1', recommendations: null } },
    errors: [{ message: 'Recommendations unavailable', path: ['book', 'recommendations'] }],
  },
};
const acceptable = (r) =>
  r.httpStatus === 200 &&
  r.body.data?.book?.id === 'B1' &&
  r.body.data.book.recommendations === null &&
  r.body.errors?.length === 1 &&
  JSON.stringify(r.body.errors[0].path) === JSON.stringify(['book', 'recommendations']);
assert(acceptable(response));
const changed = structuredClone(response);
changed.body.errors.push({ message: 'Book unavailable', path: ['book', 'id'] });
assert(!acceptable(changed));
assert(!acceptable({ httpStatus: 200, body: { errors: [{ message: 'Invalid operation' }] } }));
console.log('PASS 926');
