import assert from 'node:assert/strict';

const required=['keyboard','screen reader','contrast','reflow','automation'];
const decide=(proof,blockers)=>blockers?'blocked':required.every(x=>proof.includes(x))?'ready for review':'inconclusive';
assert.equal(decide(required,1),'blocked');assert.equal(decide(['automation'],0),'inconclusive');assert.equal(decide(required,0),'ready for review');
console.log('PASS 400');
