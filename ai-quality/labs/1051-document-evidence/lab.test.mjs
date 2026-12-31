import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const document=JSON.parse(readFileSync(new URL('./fixture.json',import.meta.url),'utf8'));
const expected=document.pages.flatMap(p=>p.rows.map(r=>({...r,page:p.page})));
function evaluate(candidate) {
  const source=expected.find(r=>r.page===candidate.page && r.row===candidate.row);
  if(!source)return 'bad-citation';
  if(source.sku!==candidate.sku || source.quantity!==candidate.quantity)return 'unsupported-value';
  return 'supported';
}
function complete(rows) {
  const keys=rows.map(r=>r.page+':'+r.row);
  return new Set(keys).size===expected.length && keys.length===expected.length &&
    rows.every(r=>evaluate(r)==='supported');
}
test('supported records and full page/row coverage',()=>{
  assert.equal(complete(expected),true);
  assert.equal(complete(expected.slice(0,2)),false);
  assert.equal(complete([expected[0],expected[0],expected[2]]),false);
});
test('correct quantity with wrong row and invented data fail',()=>{
  assert.equal(evaluate({...expected[0],page:2}),'unsupported-value');
  assert.equal(evaluate({...expected[0],quantity:'3'}),'unsupported-value');
  assert.equal(evaluate({...expected[0],row:'Z'}),'bad-citation');
});
