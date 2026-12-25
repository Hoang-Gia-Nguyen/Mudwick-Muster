import {LEVELS,levelAt} from "../proto/engine/levels.js";
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {CHARACTERS, STORIES, STARTERS, UNLOCK_HINT} from "../proto/data.js";
import {scene, decide} from "../proto/engine/stories.js";
import {accept, notify, stage, line} from "../proto/engine/petition.js";
import {rewards} from "../proto/content/rewards.js";
import {recruit, draw} from "../proto/engine/party.js";
import {load, save} from "../proto/engine/save.js";
import {simulate, buildSetup} from "../proto/sim.js";

function town() {
  return {seed:31415,unlocked:[...STARTERS],history:[],wary:[],journeys:0,
    J:{seed:71,main:"reginald",loc:"town",node:"tavern",party:["chester","hilda"],
      items:[],bench:[],deceased:[],hp:{},xp:{},watch:0,cands:[]}};
}

// Walk to the meeting place of the tracked quest line, doing the deed first if it is due.
function arrive(state,id) {
  if(state.petition!==id) accept(state,id);
  if(stage(state,id)===1) assert.equal(notify(state,line(id).goals[0]),id);
  state.J.node=stage(state,id)===0?line(id).meet:line(id).final;
}
const play=(state,id,step,i)=>{arrive(state,id);return decide(state,id,step,i)};

test("Unversioned dm2 saves keep an ongoing formation, history, settings and roster",()=>{
  const old=town();
  old.J.encounter={kind:"town",party:[{key:"chester",styleIndex:1}]};
  old.history.push({main:"wick",win:true});
  old.unlocked.push("wick");
  old.settings={lang:"vi",speed:2};
  let raw=JSON.stringify(old);
  const storage={getItem:()=>raw,setItem:(k,v)=>{assert.equal(k,"dm2");raw=v}};
  const s=load(storage);
  assert.deepEqual(s.J,{...old.J,stories:{},curve:2});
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
      assert.equal(recruit(state.J,id),false);
      assert.equal(recruit(state.J,id,"chester"),true);
      assert.equal(recruit(state.J,id,"hilda"),false);
      assert.deepEqual(state.J.party,[id,"hilda"]);
      assert.ok(state.J.bench.includes("chester"));
      state.unlocked=["hilda","chester",id];
      assert.ok(draw(state).includes(id));
    }
  }
});

test("Each recruit can lead a deterministic battle in either style",()=>{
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
  assert.equal(s.J.hp.hilda,.9);
  assert.equal(s.J.xp.hilda,20);
  play(s,"nell",1,0);
  assert.equal(s.J.charge,25);
  play(s,"brine",0,0);
  assert.equal(s.J.sight,1);
  play(s,"brine",1,0);
  assert.deepEqual(s.J.items,["permit"]);
  assert.equal(scene(s,"pincers").options[1].reward,rewards.drill.label);
  assert.equal(play(s,"pincers",0,1).reward,rewards.drill.label);
  assert.equal(s.J.xp.hilda,30);
});

test("Quest lines need their own deed, survive a new journey and keep old half-finished stories", () => {
  let s=town();
  assert.equal(accept(s,"nell"),true);
  assert.equal(notify(s,line("nell").goals[0]),null);
  play(s,"nell",0,0);
  assert.equal(notify(s,"customs"),null);
  assert.equal(notify(s,"chest"),"nell");
  assert.equal(notify(s,"chest"),null);
  s.J={...town().J};
  assert.equal(stage(s,"nell"),2);
  assert.equal(play(s,"nell",1,0).complete,true);
  assert.equal(accept(s,"nell"),true);
  assert.equal(stage(s,"nell"),0);
  assert.ok(s.unlocked.includes("nell"));
  const old=town(); old.J.stories={nell:[1]};
  s=load({getItem:()=>JSON.stringify(old)});
  assert.equal(stage(s,"nell"),1);
});

test("A newcomer joins at most two levels below the leader and never loses levels",()=>{
  const j={main:"hilda",loc:"town",node:"tavern",party:["chester"],bench:["nell","wick"],cands:[],deceased:[],xp:{hilda:LEVELS[6],chester:0,wick:LEVELS[8]}};
  assert.equal(recruit(j,"nell"),true); assert.equal(levelAt(j.xp.nell),5); assert.equal(j.xp.chester,0);
  assert.equal(recruit(j,"wick","chester"),true); assert.equal(j.xp.wick,LEVELS[8]);
  assert.equal(recruit(j,"chester","nell"),true); assert.equal(levelAt(j.xp.chester),5);
  const fresh={main:"hilda",loc:"town",node:"tavern",party:[],bench:["nell"],cands:[],deceased:[],xp:{}};
  recruit(fresh,"nell"); assert.equal(levelAt(fresh.xp.nell),1);
});
