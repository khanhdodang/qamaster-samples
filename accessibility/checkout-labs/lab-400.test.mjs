import test from 'node:test';
import assert from 'node:assert/strict';
import { decide,syntheticRows,scope } from './lab-400.mjs';
test('complete synthetic evidence means review-ready, never certified',()=>assert.equal(decide(syntheticRows()).decision,'ready for review'));
test('automation-only does not replace manual evidence',()=>{
 const r=decide(syntheticRows().filter(x=>x.method==='automation'));assert.equal(r.decision,'inconclusive');assert.equal(r.missing.length,5);
});
test('keyboard failure blocks even when five others pass',()=>{
 const rows=syntheticRows();rows[0].status='failed';const r=decide(rows);assert.equal(r.decision,'blocked');assert.equal(r.failures.length,1);
});
test('wrong revision or locale cannot substitute for current scope',()=>{
 const rows=syntheticRows();rows[0].revision='old';rows[1].locale='vi';const r=decide(rows);assert.equal(r.decision,'inconclusive');assert.equal(r.invalid.length,2);
});
test('screen reader needs named assistive technology and actual observation',()=>{
 const rows=syntheticRows();delete rows[2].assistiveTech;assert.equal(decide(rows).decision,'inconclusive');
 const other=syntheticRows();other[2].observation='';assert.equal(decide(other).decision,'inconclusive');
});
test('duplicate evidence or missing artifact is inconclusive',()=>{
 const rows=syntheticRows();assert.equal(decide([...rows,rows[0]]).decision,'inconclusive');
 rows[0].evidenceId='';assert.equal(decide(rows).decision,'inconclusive');
});
test('not-run is not passed; independent locales require independent review',()=>{
 const rows=syntheticRows();rows[0].status='not-run';assert.equal(decide(rows).decision,'inconclusive');
 assert.equal(decide(syntheticRows(),{...scope,locale:'vi'}).missing.length,6);
});
test('duplicate contradictory evidence cannot hide a verified failure',()=>{
 const rows=syntheticRows();const r=decide([...rows,{...rows[0],status:'failed'}]);
 assert.equal(r.decision,'blocked');assert.equal(r.invalid.length,1);
});
