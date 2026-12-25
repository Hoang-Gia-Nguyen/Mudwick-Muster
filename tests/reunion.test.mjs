// The reunion: an invitation, and a different set of old guardians each time.
import test from "node:test";
import assert from "node:assert/strict";
import {REGIONS,hosts} from "../proto/engine/regions.js";
import {regionOpen} from "../proto/engine/saga.js";
import {LEVELS} from "../proto/engine/levels.js";
import {buildSetup} from "../proto/sim.js";
import {FOES} from "../proto/data.js";

test("Only a leader of level 12 is invited, and never on a daily journey",()=>{
  const state=(xp,daily)=>({history:[],J:{main:"hilda",xp:{hilda:xp},daily}});
  assert.equal(regionOpen(state(LEVELS[11]-1),"reunion"),false); assert.equal(regionOpen(state(LEVELS[11]),"reunion"),true);
  assert.equal(regionOpen(state(LEVELS[11],"2026-12-26"),"reunion"),false);
});
test("Four different guardians per trip, two at the last table, and all of them turn up sooner or later",()=>{
  const met=new Set();
  for(let trip=0;trip<200;trip++) {
    const roll=i=>(trip*7919+i*104729)>>>0, seated=[1,2,3].flatMap(f=>hosts(f,roll));
    assert.equal(seated.length,4); assert.equal(new Set(seated).size,4); assert.equal(hosts(REGIONS.reunion.floors,roll).length,2);
    for(const k of seated) { assert.ok(FOES[k].boss && FOES[k].turn,k); met.add(k); }
  }
  assert.equal(met.size,Object.values(FOES).filter(f=>f.boss).length);
});
test("Two guardians never stand on neighbouring tiles",()=>{
  const all=Object.keys(FOES).filter(k=>FOES[k].boss);
  for(const a of all) for(const b of all) if(a!==b) { const [x,y]=buildSetup([{key:"hilda",isMain:true}],[a,b]).units.filter(u=>u.side); assert.equal(Math.abs(x.row-y.row),2); }
});
