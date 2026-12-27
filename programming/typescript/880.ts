import assert from 'node:assert/strict';
let released = false;
function check() {
  try {
    throw new Error('contract mismatch');
  } finally {
    released = true;
  }
}
assert.throws(check, /contract mismatch/);
assert(released);
console.log('PASS 880');
