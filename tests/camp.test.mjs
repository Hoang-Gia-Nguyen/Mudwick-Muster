import test from "node:test";
import assert from "node:assert/strict";
import { CAMP, campIdea, useCamp } from "../proto/engine/camp.js";

const fresh=(over={})=>({bonds:{},J:{main:"finn",party:["page","hilda"],hp:{},xp:{finn:100,page:100,hilda:100},watch:2,delve:{floor:1},reward:{drill:16},...over}});
test("ideas fit the moment and never come twice in a row",()=>{
  const s=fresh(); let last=null; const seen=new Set();
  for(let i=0;i<60;i++) { const idea=campIdea(s,i*7+3); assert(idea); assert.notEqual(idea.id,last); assert(CAMP[idea.id].fits(s,s.J)); last=idea.id; seen.add(last); }
  assert(!seen.has("nurse") && !seen.has("dawn") && !seen.has("tutor")); assert(seen.size>=3);
});
test("each idea does what its card says",()=>{
  const run=(id,s)=>{ s.J.reward.camp={id,who:CAMP[id].who?.(s,s.J)??null}; assert(CAMP[id].fits(s,s.J),id); assert(useCamp(s)); return s.J; };
  let j=run("nurse",fresh({hp:{page:.1}})); assert.equal(j.hp.page,.9); assert.equal(j.hp.finn,undefined);
  j=run("spark",fresh()); assert.equal(j.charge,25);
  j=run("scout",fresh()); assert.equal(j.delve.sight,1); assert(!CAMP.scout.fits({},j));
  j=run("dawn",fresh({watch:3,hp:{finn:.5}})); assert.equal(j.watch,4); assert.equal(j.hp.finn,.65);
  j=run("tutor",fresh({xp:{finn:200,page:200,hilda:40}})); assert.equal(j.xp.hilda,88);
  const s=fresh(); run("tales",s); assert.deepEqual(Object.values(s.bonds).map(b=>b.wins),[1]);
  assert(!useCamp(fresh()));
});
