import {LEVELS,levelAt} from "../proto/engine/levels.js";
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {CHARACTERS, STORIES, STARTERS, UNLOCK_HINT} from "../proto/data.js";
import {scene, decide} from "../proto/engine/stories.js";
import {accept, notify, stage, line} from "../proto/engine/petition.js";
import {rewards} from "../proto/content/rewards.js";
import {field} from "../proto/engine/collection.js";
import {load, save} from "../proto/engine/save.js";
import {simulate, buildSetup} from "../proto/sim.js";

function town() {
  const s=load({getItem:()=>JSON.stringify({seed:31415,unlocked:[...STARTERS],history:[]})});
  Object.assign(s.J,{seed:71,main:"reginald",party:["chester","hilda"],node:"tavern"}); return s;
}

// Walk to the meeting place of the tracked quest line, doing the deed first if it is due.
function arrive(state,id) {
  if(state.petition!==id) accept(state,id);
  if(stage(state,id)===1) assert.equal(notify(state,line(id).goals[0]),id);
  state.J.node=stage(state,id)===0?line(id).meet:line(id).final;
}
const play=(state,id,step,i)=>{arrive(state,id);return decide(state,id,step,i)};

test("Unversioned dm2 saves keep the team, relics, history, settings and roster",()=>{
  const old={seed:31415,unlocked:[...STARTERS],history:[],wary:["hilda"],journeys:2,J:{seed:71,main:"chester",loc:"town",node:"tavern",party:["hilda"],relics:["fang","pen","bell","pie"],items:[],bench:[],deceased:["reginald"],hp:{},xp:{chester:100},watch:3,cands:[]}};
  old.history.push({main:"wick",win:true});
  old.unlocked.push("wick");
  old.settings={lang:"vi",speed:2};
  let raw=JSON.stringify(old);
  const storage={getItem:()=>raw,setItem:(k,v)=>{assert.equal(k,"dm2");raw=v}};
  const s=load(storage);
  assert.equal(s.J.main,"chester"); assert.equal(s.J.party[0],"hilda"); assert.equal(s.J.party.length,2); assert.equal(s.J.follow,"chester"); assert.equal(s.J.watch,3);
  assert.deepEqual(s.relics,old.J.relics); assert.equal(s.J.relics.length,3); assert.ok(!s.wary);
  assert.deepEqual(s.unlocked,old.unlocked);
  assert.deepEqual(s.history,old.history);
  assert.equal(s.settings.lang,"vi");
  save(s,storage);
  assert.deepEqual(load(storage),s);
  raw="{broken";
  assert.throws(()=>load(storage));
  assert.equal(raw,"{broken");
});

test("Guilds contain distinct playable heroes, art, encounters and choices",()=>{
  const ids=Object.keys(STORIES), events=Object.values(STORIES).flatMap(s=>s.events);
  assert.ok(ids.length>=50 && events.length>=100);
  const unique=values=>assert.equal(new Set(values).size,values.length);
  unique(ids.map(id=>CHARACTERS[id].name));
  unique(ids.map(id=>CHARACTERS[id].attack.name));
  unique(ids.map(id=>readFileSync(new URL("../proto/"+CHARACTERS[id].portrait,import.meta.url)).toString("base64")));
  unique(events.map(e=>e.title));
  unique(events.map(e=>e.text));
  unique(events.flatMap(e=>e.choices.map(c=>c.result)));
  for (const event of events) {
    unique(event.choices.map(c=>c.label));
    for(const c of event.choices) assert.ok(c.reward in rewards);
  }
});

test("Every choice path survives a reload, pays once and allows one safe swap",()=>{
  for (const [id,arc] of Object.entries(STORIES)) {
    assert.ok(UNLOCK_HINT[id]);
    for(const [i,a] of arc.events[0].choices.entries()) for (const [k,b] of arc.events[1].choices.entries()) {
      let state=town();
      const before=structuredClone(state);
      assert.equal(scene(state,id).title,arc.events[0].title);
      assert.deepEqual(state,before);
      assert.equal(decide(state,id,0,i),null);
      arrive(state,id);
      assert.equal(decide(state,id,1,k),null);
      assert.equal(decide(state,id,0,i).complete,false);
      assert.equal(stage(state,id),1);
      assert.equal(decide(state,id,1,k),null);
      assert.ok(!state.unlocked.includes(id));
      state=load({getItem:()=>JSON.stringify(state)});
      assert.equal(scene(state,id).prior,a.result);
      assert.equal(play(state,id,1,k).text,b.result);
      assert.equal(scene(state,id),null);
      const done=structuredClone(state);
      assert.equal(decide(state,id,1,k),null);
      assert.deepEqual(state,done);
      assert.equal(state.J.watch,2);
      assert.deepEqual(state.endings[id],[i,k]);
      assert.equal(state.unlocked.at(-1),id);
      assert.ok(!field(state,"nobody",0)); assert.ok(field(state,id,1));
      assert.deepEqual(state.J.party,[id,"hilda"]); assert.ok(field(state,id,0)); assert.deepEqual([state.J.main,...state.J.party],[id,"reginald","hilda"]);
    }
  }
});

test("Each recruit fights a repeatable battle in either style",()=>{
  for(const key of Object.keys(STORIES)) for (const styleIndex of [0,1]) {
    const setup=buildSetup([{key,styleIndex,isMain:true}],["clerk","piglet"]);
    const opts={seed:77,lethal:true,night:!!styleIndex};
    const battle=simulate(setup,opts);
    assert.equal(battle.units[0].key,key);
    assert.ok(battle.frames.some(f=>f.actor==="p0"));
    for (const u of battle.units) assert.ok(Number.isFinite(u.hp));
    assert.deepEqual(battle,simulate(setup,opts));
  }
});

import {previewTownEvent,settleTownEvent} from "../proto/engine/town.js";
test("Town preview, requirements and settlement agree for new classes",()=>{
  const {J:j}=town();
  Object.assign(j,{node:"customs",done:{},flags:{},party:["paws","tom"],watch:1});
  const before=structuredClone(j);
  const event=previewTownEvent(j,"customs");
  assert.deepEqual(j,before);
  assert.equal(event.options[1].need,5);
  assert.equal(event.options[2].allowed,false);
  assert.equal(settleTownEvent(j,"customs",2),null);
  assert.equal(event.options[3].allowed,true);
  settleTownEvent(j,"customs",3);
  assert.equal(settleTownEvent(j,"customs",3),null);
  assert.deepEqual(j.items,["permit"]);
  assert.equal(j.flags.frogRumour,true);
  assert.equal(j.watch,2);
  assert.equal(j.xp.paws,15);
});

test("Quest prizes match previews and survive interrupted progress",()=>{
  const s=town();
  const supply=scene(s,"nell").options[0];
  assert.equal(play(s,"nell",0,0).reward,supply.reward);
  assert.deepEqual(s.J.hp,{});
  assert.equal(s.J.xp.hilda,20);
  play(s,"nell",1,0);
  assert.equal(s.J.charge,25);
  play(s,"brine",0,0);
  assert.equal(s.J.prep,25);
  play(s,"brine",1,0);
  assert.deepEqual(s.J.items,["permit"]);
  assert.equal(scene(s,"pincers").options[1].reward,rewards.drill.label);
  assert.equal(play(s,"pincers",0,1).reward,rewards.drill.label);
  assert.equal(s.J.xp.hilda,30);
});

test("Quest lines need their own deed, are kept with the save, as are old half-finished stories", () => {
  let s=town();
  assert.equal(accept(s,"nell"),true);
  assert.equal(notify(s,line("nell").goals[0]),null);
  play(s,"nell",0,0);
  assert.equal(notify(s,"customs"),null);
  assert.equal(notify(s,"boss"),"nell");
  assert.equal(notify(s,"boss"),null);
  assert.equal(stage(s,"nell"),2);
  assert.equal(play(s,"nell",1,0).complete,true);
  assert.equal(accept(s,"nell"),true);
  assert.equal(stage(s,"nell"),0);
  assert.ok(s.unlocked.includes("nell"));
  const old={seed:3,unlocked:[...STARTERS],history:[],J:{main:"reginald",party:[],xp:{},stories:{nell:[1]}}};
  s=load({getItem:()=>JSON.stringify(old)});
  assert.equal(stage(s,"nell"),1);
});

test("A newcomer joins at most two levels below the best hero and never loses levels",()=>{
  const s=town(); s.J.xp={reginald:LEVELS[6],hilda:0,nell:0}; s.unlocked.push("nell","wick");
  assert.ok(field(s,"nell",1)); assert.equal(levelAt(s.J.xp.nell),5); assert.equal(s.J.xp.hilda,0);
  s.J.xp.wick=LEVELS[8]; assert.ok(field(s,"wick",2)); assert.equal(s.J.xp.wick,LEVELS[8]);
});
