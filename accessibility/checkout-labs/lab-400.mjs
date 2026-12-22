import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
export const obligations = Object.freeze([
  ['checkout-keyboard','manual-keyboard'],
  ['dialog-focus-return','manual-keyboard'],
  ['confirmation-announcement','manual-screen-reader'],
  ['contrast','measured-contrast'],
  ['reflow','manual-viewport'],
  ['machine-checks','automation'],
]);
export const scope = Object.freeze({revision:'fixture-v1',locale:'en',browser:'training-browser',viewport:'320px'});
const key = (task,method) => JSON.stringify([task,method]);
export function decide(rows, expected=scope) {
  const missing=[],failures=[],invalid=[],seen=new Map();
  const required = new Set(obligations.map(x=>key(...x)));
  for(const r of rows) {
    const id=key(r.task,r.method);
    if(!required.has(id) || Object.keys(expected).some(k=>r[k]!==expected[k]) ||
        !r.observation?.trim() || !r.evidenceId?.trim() ||
        (r.method==='manual-screen-reader'&&!r.assistiveTech?.trim()) ||
        !['passed','failed','not-run'].includes(r.status)) {
      invalid.push(id);continue;
    }
    if(r.status==='failed'&&!failures.includes(id)) failures.push(id);
    if(seen.has(id)) {invalid.push(id);continue;}
    seen.set(id,r);
  }
  for(const id of required) if(!seen.has(id)||seen.get(id).status==='not-run') missing.push(id);
  return {decision:failures.length?'blocked':missing.length||invalid.length?'inconclusive':'ready for review',missing,failures,invalid};
}
export function syntheticRows() {
  return obligations.map(([task,method],i)=>({...scope,task,method,status:'passed',
    observation:'Synthetic expected observation only',evidenceId:'fixture-'+i,
    ...(method==='manual-screen-reader'?{assistiveTech:'synthetic reader'}:{})}));
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  assert.equal(decide(syntheticRows()).decision,'ready for review');
  assert.equal(decide(syntheticRows().filter(r=>r.method==='automation')).decision,'inconclusive');
  const rows=syntheticRows();rows[0].status='failed';
  assert.equal(decide(rows).decision,'blocked');
  console.log('PASS 400');
}
