import test from 'node:test';
import assert from 'node:assert/strict';

// Synthetic human-annotated transcript and timestamps, no recorded audio.
const gold = [
  { speaker:'agent', start:0, end:1000, text:'Check SKU BOOK-1' },
  { speaker:'learner', start:1100, end:2200, text:'Stock is three' },
];
const normalize = s => s.trim().toLowerCase().replace(/\s+/g,' ');
function evaluate(rows, tolerance=150) {
  if (!Array.isArray(rows) || rows.length!==gold.length) return false;
  return rows.every((r,i)=>{
    const g=gold[i];
    return r.speaker===g.speaker && typeof r.text==='string' &&
      normalize(r.text)===normalize(g.text) &&
      Number.isFinite(r.start) && Number.isFinite(r.end) && r.start>=0 && r.end>r.start &&
      (i===0 || r.start>=rows[i-1].end) &&
      Math.abs(r.start-g.start)<=tolerance && Math.abs(r.end-g.end)<=tolerance;
  });
}
test('normalized text, bounded timestamps and speaker attribution',()=>{
  const candidate=gold.map(r=>({...r,start:r.start+100,end:r.end+100,text:r.text.toUpperCase()}));
  assert.equal(evaluate(candidate),true);
});
test('word substitution, speaker swap, and 151 ms drift fail',()=>{
  assert.equal(evaluate([gold[0],{...gold[1],text:'Stock is free'}]),false);
  assert.equal(evaluate([{...gold[0],speaker:'learner'},gold[1]]),false);
  assert.equal(evaluate([gold[0],{...gold[1],end:2351}]),false);
});
test('missing turn and overlap fail; threshold equality allowed',()=>{
  assert.equal(evaluate(gold.slice(0,1)),false);
  assert.equal(evaluate([gold[0],{...gold[1],start:950}]),false);
  assert.equal(evaluate([gold[0],{...gold[1],end:2350}]),true);
});
