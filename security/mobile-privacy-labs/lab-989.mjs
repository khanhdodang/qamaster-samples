// Check lock-screen notification redaction and tap authorization
// Pure local synthetic policy model, not native security evidence.
import assert from 'node:assert/strict';
const text = (locked) => (locked ? 'Order update' : 'Order BOOK-42');
const destination = (signedIn, owner) => (!signedIn ? 'sign-in' : owner ? 'detail' : 'deny');
assert.equal(text(true), 'Order update');
assert.equal(destination(false, true), 'sign-in');
assert.equal(destination(true, false), 'deny');
assert.equal(destination(true, true), 'detail');
console.log('PASS: synthetic model 989');
