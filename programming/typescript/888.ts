import assert from 'node:assert/strict';
function checkout(q:number) { return Number.isInteger(q)&&q>=1&&q<=99?{status:201,cents:q*199,orders:1}:{status:422,cents:0,orders:0}; }
for (const [q,status,cents,orders] of [[1,201,199,1],[99,201,19701,1],[0,422,0,0],[100,422,0,0],[1.5,422,0,0]]) {
 assert.deepEqual(checkout(q),{status,cents,orders},'quantity='+q);
}
console.log('PASS 888');
