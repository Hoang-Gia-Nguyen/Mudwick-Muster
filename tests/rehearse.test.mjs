import test from "node:test";
import assert from "node:assert/strict";
import { buildSetup } from "../proto/sim.js";
import { rehearse, mood, shift } from "../proto/engine/rehearse.js";
const make=(lvl,foe)=>()=>buildSetup([{key:"reginald",isMain:true,level:lvl,col:2,row:1,styleIndex:0},{key:"griselda",level:lvl,col:0,row:1,styleIndex:0}],["troll","netter","slinger"],{lvl:foe});
test("a rehearsal is repeatable and leaves its options alone",()=>{
  const opts={seed:9,lethal:true,relics:[]}, before=JSON.stringify(opts), a=rehearse(make(3,3),opts);
  assert.deepEqual(rehearse(make(3,3),opts),a); assert.equal(JSON.stringify(opts),before); assert(a.wins<=a.runs && a.falls<=a.runs);
});
test("a stronger party looks safer",()=>{
  const weak=rehearse(make(1,7),{seed:4,lethal:true}), strong=rehearse(make(12,1),{seed:4,lethal:true});
  assert(strong.wins>weak.wins); assert.equal(mood(strong),0); assert.equal(mood(weak),3); assert.equal(shift(strong,weak),1); assert.equal(shift(weak,strong),-1); assert.equal(shift(weak,weak),0); assert.equal(shift(weak,null),0);
});
