// The reunion: an invitation, and a different set of old guardians each time.
import test from "node:test";
import assert from "node:assert/strict";
import {hosts} from "../proto/engine/regions.js";
import {buildSetup} from "../proto/sim.js";
import {FOES} from "../proto/data.js";

test("Two different guardians per visit, and all of them turn up sooner or later",()=>{
  const met=new Set();
  for(let trip=0;trip<300;trip++) {
    const seated=hosts(i=>(trip*7919+i*104729)>>>0); assert.equal(new Set(seated).size,2);
    for(const k of seated) { assert.ok(FOES[k].boss && FOES[k].turn,k); met.add(k); }
  }
  assert.equal(met.size,Object.values(FOES).filter(f=>f.boss).length);
});
test("Two guardians never stand on neighbouring tiles",()=>{
  const all=Object.keys(FOES).filter(k=>FOES[k].boss);
  for(const a of all) for(const b of all) if(a!==b) { const [x,y]=buildSetup([{key:"hilda",isMain:true}],[a,b]).units.filter(u=>u.side); assert.equal(Math.abs(x.row-y.row),2); }
});
