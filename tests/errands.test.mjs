import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS } from "../proto/data.js";
import { BESTIARY } from "../proto/content/bestiary.js";
import { EXPEDITIONS } from "../proto/content/expeditions.js";
import { ERRANDS } from "../proto/content/story/errands.js";
import { NOTES } from "../proto/content/story/beasts.js";
import { HERO_BRANCHES } from "../proto/content/advance.js";
import { MAX_RELICS } from "../proto/content/relics.js";
import { recordBeasts, finished, helps, errandJourney, errandExpedition } from "../proto/engine/errands.js";
import { load } from "../proto/engine/save.js";
import { pack, unpack } from "../proto/engine/transfer.js";
import { translateLog } from "../proto/content/vi/words.js";

const both=x=>Array.isArray(x) && x.length===2 && x.every(s=>typeof s==="string" && s.trim());
const won=ids=>ids.map(route=>({win:true,route}));
const state=(history,daily=null)=>({history,J:{main:"reginald",party:["griselda"],hp:{reginald:.5,griselda:.95},relics:[],daily}});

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
test("a storyline helps only when all six places are cleared, and never in a daily journey", () => {
  for(const e of ERRANDS) {
    const ids=Object.keys(e.sites);
    assert(!finished(state(won(ids.slice(1))),e));
    assert(!helps(state(won(ids.slice(1))),e.perk));
    assert(!helps(state([...won(ids.slice(1)),{win:false,route:ids[0]}]),e.perk));
    assert(helps(state(won(ids)),e.perk));
    assert(!helps(state(won(ids),"2026-01-01"),e.perk));
  }
  const s=state(won(Object.keys(EXPEDITIONS)));
  errandJourney(s,7); assert.equal(s.J.startXp,40); assert.equal(s.J.relics.length,1);
  errandExpedition(s); assert.equal(s.J.sight,1); assert.deepEqual(s.J.hp,{reginald:.7,griselda:1});
  s.J.relics=Array(MAX_RELICS).fill("pen"); errandJourney(s,7); assert.equal(s.J.relics.length,MAX_RELICS);
  const none=state([]); errandJourney(none,7); errandExpedition(none); assert.deepEqual(none,state([]));
});
test("the beast book counts wins, ignores other foes and fills in earlier clears", async () => {
  const s=state([]);
  assert.deepEqual(recordBeasts(s,["reedSnail","reedSnail","troll"]),["reedSnail"]);
  assert.deepEqual(recordBeasts(s,["reedSnail"]),[]);
  assert.deepEqual(s.beasts,{reedSnail:3});
  const old=JSON.stringify({unlocked:["reginald"],history:won(["reeds"]),J:null});
  const loaded=load({getItem:()=>old});
  assert.deepEqual(loaded.beasts,{crownedSwampHydra:1,reedSnail:1,lilyShark:1});
  assert.deepEqual((await unpack(await pack(loaded))).beasts,loaded.beasts);
  await assert.rejects(unpack(await pack({...loaded,beasts:{nobody:1}})),/newer/);
  await assert.rejects(unpack(await pack({...loaded,beasts:{reedSnail:"x"}})),/damaged/);
});
test("every calling has a battle log line in Vietnamese", () => {
  for(const {name} of Object.values(HERO_BRANCHES).flat()) assert.equal(translateLog(`Fen answers a calling: ${name[0]}.`),`Fen phát huy nhánh ${name[1]}.`);
});
