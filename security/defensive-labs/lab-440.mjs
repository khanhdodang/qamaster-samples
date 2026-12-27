import assert from 'node:assert/strict';

const required = { mode: 'enforce', defaultSrc: "'self'", objectSrc: "'none'" };
const mismatch = (x) => Object.keys(required).filter((k) => x[k] !== required[k]);
assert.deepEqual(mismatch(required), []);
assert.deepEqual(mismatch({ ...required, mode: 'report-only' }), ['mode']);
console.log('PASS 440');
