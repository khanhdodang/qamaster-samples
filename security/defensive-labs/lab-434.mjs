import assert from 'node:assert/strict';

const request = () => ({ status: 202, message: 'If eligible, follow the recovery instructions' });
assert.deepEqual(request(true), request(false));
const record = { used: false, expires: 10 };
const consume = (t) => {
  if (record.used || t >= record.expires) return false;
  record.used = true;
  return true;
};
assert(consume(9));
assert(!consume(9));
console.log('PASS 434');
