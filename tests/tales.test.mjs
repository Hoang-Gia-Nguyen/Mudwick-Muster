import test from "node:test";
import assert from "node:assert/strict";
import { TALES, WAYSIDE, TOWN_SCENES } from "../proto/content/story/encounters.js";
import { SEQUELS } from "../proto/content/story/sequels.js";
import { taleOf, sceneOf, settleTale } from "../proto/engine/tales.js";

const fresh=(over={})=>({told:{},saga:{at:0,step:0,picks:[],clips:0},J:{seed:7,main:"reginald",party:["griselda"],hp:{},xp:{},relics:[],watch:0,delve:{region:"marsh",floor:1,tales:0},...over}});
const meet=(s,i=0)=>{ const t=taleOf(s.J,s.told); assert(settleTale(s,t,i,()=>3)); s.J.delve.tales++; return t; };
test("a second trip to the same place tells new stories",()=>{
  const s=fresh(), met=[]; for(let trip=0;trip<3;trip++) { s.J.delve={region:"marsh",floor:1,tales:0}; for(let i=0;i<4;i++) met.push(meet(s).id); }
  assert.equal(new Set(met).size,12);
});
test("a sequel comes later, once, and remembers the choice",()=>{
  for(const q of SEQUELS) {
    const base=WAYSIDE.find(t=>t.id===q.after); assert(base,q.id); assert.equal(q.recall.length,base.options.length,q.id);
    for(const x of [q.title,q.text,...q.recall,...Object.values(q.voices)]) assert(x.length===2 && x.every(Boolean),q.id);
    base.options.forEach((_,pick)=>{
      const s=fresh(); s.told={[q.after]:{at:1,pick}}; assert.notEqual(taleOf(s.J,s.told).id,q.id);
      s.told.x={at:4,pick:0}; const t=taleOf(s.J,s.told); assert.equal(t.id,q.id); assert(t.text[0].startsWith(q.recall[pick][0])); assert(t.text[1].startsWith(q.recall[pick][1]));
    });
    q.options.forEach((o,i)=>{ for(const die of [1,6]) { const s=fresh({hp:{reginald:.1}}), out=settleTale(s,q,i,()=>die); assert(out.got.length && out.text.length===2,q.id); assert(s.J.hp.reginald>0); } });
  }
  assert.equal(new Set([...SEQUELS,...WAYSIDE,...Object.values(TALES).flat(),...Object.values(TOWN_SCENES).flat()].map(t=>t.id)).size,SEQUELS.length+WAYSIDE.length+[...Object.values(TALES),...Object.values(TOWN_SCENES)].flat().length);
});
test("town places go through all their scenes before one comes back",()=>{
  for(const id of Object.keys(TOWN_SCENES)) { const s=fresh(), met=[]; for(let i=0;i<3;i++) { const t=sceneOf(s.J,id,s.told); met.push(t.id); settleTale(s,t,0,()=>3); s.J.watch+=i; } assert.equal(new Set(met).size,3,id); }
});
test("a daily ignores what this player has met",()=>{
  const s=fresh({daily:"2026-12-26"}), t=taleOf(s.J,s.told); assert.equal(taleOf(s.J,{[t.id]:{at:9,pick:0}}).id,t.id); settleTale(s,t,0,()=>3); assert.deepEqual(s.told,{});
});
