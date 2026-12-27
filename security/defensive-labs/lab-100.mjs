import assert from 'node:assert/strict';

const usable = (record, now) => !record.used && now < record.expiry;
assert(usable({ used: false, expiry: 10 }, 9));
assert(!usable({ used: false, expiry: 10 }, 10));
assert(!usable({ used: true, expiry: 10 }, 9));
console.log('PASS 100');
