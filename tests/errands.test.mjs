import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS } from "../proto/data.js";
import { BESTIARY } from "../proto/content/bestiary.js";
import { EXPEDITIONS } from "../proto/content/expeditions.js";
import { ERRANDS } from "../proto/content/story/errands.js";
import { NOTES } from "../proto/content/story/beasts.js";
import { HERO_BRANCHES } from "../proto/content/advance.js";
import { afterFight, beforeBoss, extraXp, promised } from "../proto/engine/perks.js";
import { recordBeasts, finished, helps } from "../proto/engine/errands.js";
import { load } from "../proto/engine/save.js";
import { pack, unpack } from "../proto/engine/transfer.js";
import { translateLog } from "../proto/content/vi/words.js";

const both=x=>Array.isArray(x) && x.length===2 && x.every(s=>typeof s==="string" && s.trim());
const state=(stages=[],daily=null)=>({unlocked:[],relics:[],stages:Object.fromEntries(stages.map(id=>[id,[1]])),J:{main:"reginald",party:["griselda"],hp:{reginald:.5,griselda:.95},relics:[],daily}});

test("every side expedition belongs to one storyline and every creature has a page", () => {
  assert.deepEqual(ERRANDS.flatMap(e=>Object.keys(e.sites)),Object.keys(EXPEDITIONS));
  for(const e of ERRANDS) {
    assert(CHARACTERS[e.patron]); for(const x of [e.title,e.why,e.gain]) assert(both(x),e.id);
    for(const [id,s] of Object.entries(e.sites)) assert(both(s.ask) && both(s.done),id);
    for(const [who,...text] of e.end) assert(["me",e.patron].includes(who) && both(text),e.id);
  }
  assert.deepEqual(Object.keys(NOTES),BESTIARY.map(b=>b[0]));
  for(const [k,n] of Object.entries(NOTES)) assert(both(n) && n[0]!==n[1],k);
});
test("a storyline helps only when all six places are cleared, and never in the daily stage", () => {
  for(const e of ERRANDS) {
    const ids=Object.keys(e.sites);
    assert(!finished(state(ids.slice(1)),e));
    assert(!helps(state(ids.slice(1)),e.perk));
    assert(helps(state(ids),e.perk));
    assert(!helps(state(ids,"2026-01-01"),e.perk));
  }
  const s=state(Object.keys(EXPEDITIONS)), none=state();
  assert.equal(extraXp(s),.1); assert.equal(afterFight(s),.1); assert.equal(beforeBoss(s),.15); assert.equal(promised(s,7).length,1); assert.deepEqual(promised(s,7),[]); assert.equal(s.relics.length,1);
  assert.deepEqual([extraXp(none),afterFight(none),beforeBoss(none),promised(none,7)],[0,0,0,[]]);
});
test("the beast book counts wins, ignores other foes and fills in earlier clears", async () => {
  const s=state([]);
  assert.deepEqual(recordBeasts(s,["reedSnail","reedSnail","troll"]),["reedSnail"]);
  assert.deepEqual(recordBeasts(s,["reedSnail"]),[]);
  assert.deepEqual(s.beasts,{reedSnail:3});
  const old=JSON.stringify({unlocked:["reginald"],history:[{win:true,route:"reeds"}],J:null});
  const loaded=load({getItem:()=>old});
  assert.deepEqual(loaded.beasts,{crownedSwampHydra:1,reedSnail:1,lilyShark:1});
  assert.deepEqual((await unpack(await pack(loaded))).beasts,loaded.beasts);
  await assert.rejects(unpack(await pack({...loaded,beasts:{nobody:1}})),/newer/);
  await assert.rejects(unpack(await pack({...loaded,beasts:{reedSnail:"x"}})),/damaged/);
});
test("every calling has a battle log line in Vietnamese", () => {
  for(const {name} of Object.values(HERO_BRANCHES).flat()) assert.equal(translateLog(`Fen answers a calling: ${name[0]}.`),`Fen phát huy nhánh ${name[1]}.`);
});
