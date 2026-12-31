import test from 'node:test';
import assert from 'node:assert/strict';

// Human-annotated positive-area boxes in fixture.svg pixel coordinates.
const gold = { label: 'BOOK-1', box: [20,20,100,60] };
const overlap = (a,b) => Math.max(0, Math.min(a[2],b[2])-Math.max(a[0],b[0])) *
  Math.max(0, Math.min(a[3],b[3])-Math.max(a[1],b[1]));
const area = b => (b[2]-b[0])*(b[3]-b[1]);
const validBox = b => Array.isArray(b) && b.length===4 && b.every(Number.isFinite) &&
  b[0]>=0 && b[1]>=0 && b[2]<=200 && b[3]<=120 && area(b)>0 &&
  b[2]>b[0] && b[3]>b[1];
function evaluate(candidate) {
  if (!validBox(candidate.box)) return { pass:false, reason:'invalid-box' };
  const intersection=overlap(gold.box,candidate.box);
  const iou=intersection/(area(gold.box)+area(candidate.box)-intersection);
  return { pass:candidate.label===gold.label && iou>=0.5, iou };
}
test('recorded correct label and exact box',()=>{
  assert.deepEqual(evaluate({label:'BOOK-1',box:[20,20,100,60]}),{pass:true,iou:1});
});
test('wrong labels and non-overlapping boxes fail independently',()=>{
  assert.equal(evaluate({label:'BOOK-2',box:gold.box}).pass,false);
  assert.deepEqual(evaluate({label:'BOOK-1',box:[120,70,180,95]}),{pass:false,iou:0});
  assert.equal(evaluate({label:'BOOK-1',box:[100,60,20,20]}).reason,'invalid-box');
});
test('partial localization meets the illustrative 0.5 threshold exactly',()=>{
  assert.deepEqual(evaluate({label:'BOOK-1',box:[20,20,60,60]}),{pass:true,iou:0.5});
});
