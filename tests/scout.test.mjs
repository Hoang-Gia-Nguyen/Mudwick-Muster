import test from "node:test"; import assert from "node:assert/strict"; import { scout, FULL, SHOWN } from "../proto/engine/scout.js";
const value={a:5,b:5,c:2,d:9,e:1,f:12,g:6,h:7}, sum=t=>t.reduce((n,k)=>n+value[k],0), play=(t,runs)=>({wins:Math.min(runs,Math.round(sum(t)/30*runs)),edge:sum(t)/30-1}), pool=Object.keys(value);
test("scouting names the heroes who help most, once each, in the best place",async()=>{
  const r=await scout({team:["a","b","c"],pool,play}); assert.equal(r.base,12); assert.equal(r.picks[0].key,"f"); assert.equal(r.picks[0].slot,2); assert.ok(r.picks.length<=SHOWN);
  assert.equal(new Set(r.picks.map(p=>p.key)).size,r.picks.length); assert.ok(r.picks.every(p=>p.wins>=r.base+3 && !["a","b","c"].includes(p.key))); assert.deepEqual(r.picks.map(p=>p.wins),r.picks.map(p=>p.wins).sort((a,b)=>b-a));
});
test("scouting leaves a sure win alone, fills an empty place, and stops when nobody is looking",async()=>{
  assert.deepEqual(await scout({team:["a","b","c"],pool,play:(t,r)=>({wins:r,edge:1})}),{base:FULL,picks:[]}); assert.ok((await scout({team:["a","b"],pool,play})).picks.every(p=>p.slot===2));
  assert.equal(await scout({team:["a","b","c"],pool,play,alive:()=>false}),null); assert.deepEqual((await scout({team:["a","b","c"],pool:["a","b","c"],play})).picks,[]);
});
test("when nobody wins it alone, scouting names who brings the team closest",async()=>{
  const r=await scout({team:["a","b","c"],pool,play:t=>({wins:0,edge:sum(t)/30-1})}); assert.equal(r.base,0); assert.equal(r.picks[0].key,"f"); assert.ok(r.picks.length<=2 && r.picks.every(p=>p.closer));
});
