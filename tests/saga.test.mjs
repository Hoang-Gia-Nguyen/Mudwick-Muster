import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS, STORIES, TOWN, FOES } from "../proto/data.js";
import { SAGA, AFTERMATH, CLIPPINGS, STANDINS } from "../proto/content/story/saga.js";
import { TALES, TOWN_SCENES } from "../proto/content/story/encounters.js";
import { saga, chapter, advance, meeting, witnesses } from "../proto/engine/saga.js";
import { settleTale, previewTale, sceneOf, taleOf } from "../proto/engine/tales.js";
import { ORDER } from "../proto/engine/areas.js";
import { REGIONS } from "../proto/engine/regions.js";
import { load } from "../proto/engine/save.js";
import { extraXp, openStage, promised } from "../proto/engine/perks.js";

const pair=(x,at)=>assert(Array.isArray(x) && x.length===2 && x.every(s=>typeof s==="string" && s.trim()),at);
const fresh=()=>({unlocked:["reginald","griselda","bardolph","chester","hilda"],history:[],stages:{},relics:[],petitions:{},
  J:{main:"reginald",party:["griselda","chester"],loc:"town",node:"tavern",hp:{},xp:{},relics:[],items:[],seed:9,watch:0}});

test("the main story is complete in both languages and set in real places", () => {
  for(const c of SAGA) {
    pair(c.title,c.id);c.front.forEach(x=>pair(x,c.id));pair(c.goal,c.id);
    assert(REGIONS[c.region]);
    for(const part of [c.talk,c.errand,c.decision]) {
      if(part.place) assert(TOWN[part.place],part.place);
      if(part.who) assert(CHARACTERS[part.who]||FOES[part.who],part.who);
      for(const [who,text] of part.lines??[]) { pair(text,c.id); assert(who==="me"||who===part.who,`${c.id} ${who}`); }
    }
    for(const x of c.decision.choices) for(const t of [x.label,x.end,x.boon]) pair(t,c.id);
  }
  assert.equal(AFTERMATH.length,SAGA.at(-1).decision.choices.length);
  AFTERMATH.flat().forEach(x=>pair(x,"aftermath")); CLIPPINGS.forEach(x=>pair(x,"clipping"));
  for(const who of Object.values(STANDINS)) assert(CHARACTERS[who]);
});
test("every ending can be reached in order, and every decision leaves something behind", () => {
  for(const picks of [[0,0,0],[1,1,1],[0,1,2]]) {
    const s=fresh();
    for(const [at,c] of SAGA.entries()) {
      assert.equal(chapter(s),c);
      assert(!advance(s,"talk"),"must stand at the right place");
      s.J.node=meeting(s).place; assert(advance(s,"talk"));
      if(c.errand.witnesses) {
        assert.equal(meeting(s),null);
        for(const id of Object.keys(STORIES).slice(0,c.errand.witnesses)) s.unlocked.push(id);
        assert(witnesses(s).length>=c.errand.witnesses);
      } else { s.J.node=meeting(s).place; assert(advance(s,"talk")); }
      assert.equal(saga(s).step,2);
      assert(!advance(s,"decide",0)); assert(!advance(s,"region","elsewhere"));
      assert(advance(s,"region",c.region)); assert(!advance(s,"decide",9));
      assert(advance(s,"decide",picks[at]));
    }
    assert.equal(chapter(s),null); assert.deepEqual(saga(s).picks,picks);
    assert(!advance(s,"region","marsh"));
    openStage(s); assert(picks[0]===0?s.J.charge===25&&!s.J.prep:s.J.prep===25&&!s.J.charge);
    assert.equal(promised(s,5).length,picks[1]===0?1:0); assert.deepEqual(promised(s,5),[]);
    assert(Math.abs(extraXp(s)-(.1+(picks[1]===1?.1:0)))<1e-9);
    s.J.daily="2026-12-27"; assert.equal(extraXp(s),0);
  }
});
test("winning early skips the errands instead of blocking the story", () => {
  const s=fresh(); assert(advance(s,"region","marsh")); assert.equal(saga(s).step,3); assert(!advance(s,"region","marsh"));
});
test("saves from before the main story still load", () => {
  const old={version:2,seed:1,unlocked:["reginald"],history:[{win:true,route:"bridge"}],J:null,settings:{lang:"en"}};
  const s=load({getItem:()=>JSON.stringify(old)});
  assert.deepEqual(s.saga,{at:0,step:0,picks:[],clips:0}); assert.equal(s.settings.lang,"en");
});
test("every small scene settles, stays bilingual and never kills", () => {
  for(const list of [...Object.values(TALES),...Object.values(TOWN_SCENES)]) for(const tale of list) {
    pair(tale.title,tale.id);pair(tale.text,tale.id);
    assert(tale.options.some(o=>!o.cls),tale.id);
    for(const v of Object.values(tale.voices)) pair(v,tale.id);
    tale.options.forEach((o,i)=>{ for(const die of [1,6]) {
      const s=fresh(); s.J.hp={reginald:.1,griselda:.2}; const before=JSON.stringify(s);
      const view=previewTale(s.J,tale); assert.equal(JSON.stringify(s),before,"a preview spends nothing");
      const out=settleTale(s,tale,i,()=>die);
      if(!view.options[i].allowed) { assert.equal(out,null); continue; }
      pair(o.label,tale.id);pair(out.text,tale.id); assert(out.got.length,tale.id);
      for(const hp of Object.values(s.J.hp)) assert(hp>0 && hp<=1);
    }});
  }
  for(const id of Object.keys(TALES)) assert(REGIONS[id] && TALES[id].length);
});
test("the same meeting does not come back until the others have been seen", () => {
  for(const region of ["marsh","regret","press","reeds"]) for(let seed=1;seed<60;seed++) {
    const told={}, met=[]; for(let i=0;i<3;i++) { const id=taleOf({seed,watch:0,delve:{region}},told).id; met.push(id); told[id]={at:i+1,pick:0}; }
    assert.equal(new Set(met).size,3,region);
  }
});
test("any seed finds a scene, negative ones too", () => {
  for(const seed of [-463861123,-1,0,7,1537883519]) for(let watch=0;watch<8;watch++) {
    for(const id of Object.keys(TOWN_SCENES)) assert(sceneOf({seed,watch},id),`${id} ${seed}`);
    for(const region of ORDER) assert(taleOf({seed,watch,delve:{region}}));
  }
});
