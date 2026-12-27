import assert from 'node:assert/strict';

const form = {
  id: 'address',
  labelFor: 'address',
  describedBy: 'address-error',
  errors: { 'address-error': 'Enter a shipping address' },
};
const valid = (x) => x.id === x.labelFor && Boolean(x.errors[x.describedBy]);
assert(valid(form));
assert(!valid({ ...form, describedBy: 'missing' }));
console.log('PASS 394');
