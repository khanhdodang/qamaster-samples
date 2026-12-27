// Lecture 813: Synthetic order dataset schema. Original synthetic fixture, reference solution and assertions.
// No live model, network, credentials, external writes or paid service.
import test from 'node:test';
import assert from 'node:assert/strict';
function validate(row) {
  const errors = [];
  if (typeof row.email !== 'string' || !/^[-\w.]+@example\.test$/.test(row.email))
    errors.push('email');
  if (!Number.isFinite(row.price) || row.price <= 0) errors.push('price');
  if (!Number.isInteger(row.quantity) || row.quantity < 1 || row.quantity > 10)
    errors.push('quantity');
  if (typeof row.postcode !== 'string' || !/^\d{5}$/.test(row.postcode)) errors.push('postcode');
  return errors;
}
const valid = {
  name: 'Test Shopper',
  email: 'shopper@example.test',
  price: 19.5,
  quantity: 2,
  postcode: '01234',
};
test('valid and invalid postcode isolated', () => {
  assert.deepEqual(validate(valid), []);
  assert.deepEqual(validate({ ...valid, postcode: '1234' }), ['postcode']);
  assert.deepEqual(validate({ ...valid, postcode: 12345 }), ['postcode']);
});
test('multiple invalid fields reported without accepting coercion', () =>
  assert.deepEqual(validate({ ...valid, email: 'not-an-example', price: -3, quantity: 20 }), [
    'email',
    'price',
    'quantity',
  ]));
