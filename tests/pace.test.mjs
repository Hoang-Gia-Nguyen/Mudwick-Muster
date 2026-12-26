import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS } from "../proto/data.js";
import { buildSetup, simulate } from "../proto/sim.js";
import { mopUp, pacing, HURRY, WARM } from "../proto/engine/pace.js";

const u=(id,side,hp,alive=true)=>({id,side,hp,alive}), plain=()=>false;
test("only a decided fight is hurried",()=>{
  assert(mopUp([u("a",0,50),u("b",0,50),u("x",1,40),u("y",1,0,false)],plain));
  assert(!mopUp([u("a",0,50),u("b",0,50),u("x",1,40),u("y",1,5)],plain),"two foes");
  assert(!mopUp([u("a",0,500),u("x",1,40)],plain),"one friend");
  assert(!mopUp([u("a",0,30),u("b",0,30),u("x",1,55)],plain),"too close");
  assert(!mopUp([u("a",0,50),u("b",0,50),u("x",1,40)],id=>id==="x"),"boss");
});
test("hurrying changes no frame, spares ultimates and the last blow, and almost never misjudges",()=>{
  const heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman"); let hurried=0, all=0, wrong=0, fights=0, warm=0, early=0;
  for(let i=0;i<120;i++) {
    const party=[0,1,2].map(n=>({key:heroes[(i*3+n*7)%heroes.length],isMain:!n,level:3,styleIndex:i%2,hpPct:.7,col:2-n%2,row:n}));
    const s=buildSetup(party,[["brawler","slinger"],["netter","toad","brute"],["mimic","piglet"]][i%3],{lvl:3,relics:[]});
    const {frames,result}=simulate(s,{seed:i,lethal:true,relics:[],headStart:{0:0,1:0}}), before=JSON.stringify(frames), pace=pacing(frames,s.units);
    assert.equal(JSON.stringify(frames),before); assert.equal(pace.length,frames.length);
    frames.forEach((f,n)=>{ if(f.kind==="ult") assert.equal(pace[n],1); });
    let acts=0; frames.forEach((f,n)=>{ if(["attack","skill","move","skip","wait"].includes(f.kind)) acts++; if(WARM.some(([,x])=>x===pace[n])) { warm++; if(acts<=WARM.at(-1)[0]) early++; } });
    const fast=pace.filter(x=>x===HURRY).length; hurried+=fast; all+=frames.length; if(fast) { fights++; if(result!=="victory") wrong++; }
    if(result==="victory") { const end=frames.findIndex(f=>!f.units.some(x=>x.alive && s.units.find(y=>y.id===x.id).side===1)); assert.equal(pace[end],1); }
  }
  // Long battles warm up step by step, never beyond the pace of a decided one.
  assert(warm>200,`${warm}`); assert(WARM.every(([,x])=>x>1 && x<HURRY)); assert.equal(early,0);
  assert(hurried/all>.1,`${hurried}/${all}`); assert(wrong<=fights*.03,`${wrong}/${fights}`);
});
