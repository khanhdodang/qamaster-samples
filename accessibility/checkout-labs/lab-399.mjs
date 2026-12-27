import assert from 'node:assert/strict';

const severity = (x) => (x.blocked && !x.workaround ? 'blocker' : x.blocked ? 'major' : 'review');
assert.equal(severity({ blocked: true, workaround: false }), 'blocker');
assert.equal(severity({ blocked: false, workaround: false }), 'review');
console.log('PASS 399');
