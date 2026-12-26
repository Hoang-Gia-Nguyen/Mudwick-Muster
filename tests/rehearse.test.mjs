import test from "node:test";
import assert from "node:assert/strict";
import { buildSetup, simulate } from "../proto/sim.js";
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
test("the odds mean something: close fights are not all or nothing, and what looks safe is won",()=>{
  let between=0, safe=0, won=0, dangerous=0, lucky=0;
  for(let foe=1;foe<=14;foe++) for(let seed=1;seed<=6;seed++) for(const col of [0,2]) {
    const build=()=>buildSetup([{key:"reginald",isMain:true,level:3,col,row:1,styleIndex:0},{key:"griselda",level:3,col:1,row:seed%3,styleIndex:0}],["troll","netter","slinger"].slice(seed%2),{lvl:foe});
    const opts={seed,lethal:true}, odds=rehearse(build,opts), real=simulate(build(),opts).result==="victory", m=mood(odds);
    if(odds.wins && odds.wins<odds.runs) between++; if(m===0) { safe++; won+=real; } if(m===3) { dangerous++; lucky+=real; }
  }
  assert(between>=15,`${between} in between`); assert(safe>10 && won/safe>=.9,`${won}/${safe}`); assert(dangerous>10 && lucky/dangerous<=.4,`${lucky}/${dangerous}`);
});
