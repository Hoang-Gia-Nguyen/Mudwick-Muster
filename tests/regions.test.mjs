import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { CHARACTERS, FOES, RELICS, ITEMS, STORIES } from "../proto/data.js";
import { REGIONS, lastFloor, regionOf } from "../proto/engine/regions.js";
import { branchesOf, branchOf } from "../proto/content/advance.js";
import { load, save } from "../proto/engine/save.js";
import { genFloor } from "../proto/delve.js";
import { buildSetup, simulate } from "../proto/sim.js";
import { SCENES } from "../proto/content/vi/scenes.js";
import { WORDS, translateLog } from "../proto/content/vi/words.js";
import { bark } from "../proto/content/barks.js";

test("the crypt has three floors of its own foes and its own guardian", () => {
  assert.equal(lastFloor({delve:{region:"regret"}}),3);
  assert.equal(lastFloor({route:"bridge"}),2);
  assert.equal(regionOf({}),"marsh");
  for(const r of [REGIONS.regret,REGIONS.press]) for(let floor=1;floor<=3;floor++) for(let seed=1;seed<=25;seed++) {
    const F=genFloor(seed*31,floor,{boss:floor===3,monsters:r.monsters[floor],guardian:r.guardian});
    const types=F.monsters.map(m=>m.type);
    assert(types.length);
    for(const type of types) assert(r.monsters[floor].includes(type) || type===r.guardian || type==="mimic",`${type} on floor ${floor}`);
    assert.equal(types.includes(r.guardian),floor===3);
  }
});
test("every painted foe has its picture", () => {
  for(const [id,f] of Object.entries(FOES)) if(f.art) assert(existsSync(new URL(`../proto/media/foes/${id}.webp`,import.meta.url)),id);
});
test("every hero has two callings and both change a level 10 fighter", () => {
  for(const [k,c] of Object.entries(CHARACTERS)) {
    if(k==="journeyman") continue;
    const pair=branchesOf(k,c.cls);
    assert.equal(pair.length,2,k);
    for(const b of pair) for(const text of [b.name,b.vow,b.text]) assert(text.length===2 && text.every(Boolean),k);
    assert.equal(branchOf(k,c.cls,undefined),null);
    const party=b=>[{key:k,level:10,isMain:true,branch:b}];
    const plain=JSON.stringify(simulate(buildSetup(party(),["librarian"],{lvl:4}),{seed:5}).frames);
    for(const b of [0,1]) assert.notEqual(JSON.stringify(simulate(buildSetup(party(b),["librarian"],{lvl:4}),{seed:5}).frames),plain,`${k} ${b}`);
  }
});
test("every guild scene and rule text has a Vietnamese version", () => {
  for(const [id,arc] of Object.entries(STORIES)) {
    assert.equal(SCENES[id]?.length,arc.events.length,id);
    SCENES[id].forEach((s,i)=>{
      assert(s.title && s.text,id);
      assert.equal(s.choices.length,arc.events[i].choices.length,id);
      for(const c of s.choices) assert(c.label && c.result,id);
    });
  }
  for(const f of Object.values(FOES)) assert(WORDS[f.name],f.name);
  for(const r of Object.values(RELICS)) assert(WORDS[r.name] && WORDS[r.text],r.name);
  for(const i of Object.values(ITEMS)) assert(WORDS[i],i);
  for(const c of Object.values(CHARACTERS)) for(const s of c.styles) assert(WORDS[s.note],s.note);
});
test("battle log lines read as Vietnamese", () => {
  const missing=new Set(), heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman"), foes=Object.keys(FOES);
  heroes.forEach((k,i)=>{
    const r=simulate(buildSetup([{key:k,level:10,isMain:true,branch:i%2},{key:heroes[(i+7)%50],level:9},{key:heroes[(i+19)%50],level:9}],[foes[i%foes.length],foes[(i+5)%foes.length],foes[(i+11)%foes.length]],{lvl:7}),{seed:i+1,night:i%2===0,lethal:true});
    for(const f of r.frames) for(const line of [f.log??[]].flat()) if(translateLog(line)===line) missing.add(line.replace(/\d+/g,"N"));
  });
  assert.deepEqual([...missing].slice(0,60),[]);
});
test("shouts exist in both languages", () => {
  for(const id of Object.keys(FOES)) for(const lang of ["en","vi"]) assert(bark("start",id,1,3,lang),id);
  assert.notEqual(bark("cheer","wick",0,1,"en"),bark("cheer","wick",0,1,"vi"));
});

test("30 side expeditions cover 90 species and 10 bosses without changing the daily route", async()=>{
  const {EXPEDITIONS}=await import("../proto/content/expeditions.js");
  const {regionOpen}=await import("../proto/engine/saga.js");
  const species=new Set(), bosses=new Set();
  assert.equal(Object.keys(EXPEDITIONS).length,30);
  for(const [id,r] of Object.entries(EXPEDITIONS)){
    assert(regionOpen({J:{},history:[]},id));
    assert(!regionOpen({J:{daily:"2026-12-24"},history:[]},id));
    assert(existsSync(new URL("../proto/"+r.art,import.meta.url)),id);
    const F=genFloor(11,1,{monsters:r.monsters[1],guardian:r.guardian,boss:true});
    assert.equal(F.monsters.length,4);
    for(const {type,behavior} of F.monsters){
      assert(FOES[type].art && behavior);
      (FOES[type].boss?bosses:species).add(type);
    }
    assert.equal(FOES[r.guardian].name,r.boss[0]);
    assert.equal(WORDS[r.boss[0]],r.boss[1]);
    const party=["reginald","griselda","hilda"].map((key,i)=>({key,isMain:i===0,level:r.advice}));
    const result=simulate(buildSetup(party,[r.guardian,...r.guards],{lvl:r.foeLevel+1}),{seed:11});
    assert(result.units.every(u=>Number.isFinite(u.hp)));
  }
  assert.equal(species.size,90);
  assert.equal(bosses.size,10);
});

test("each playable calling has a dedicated sprite and keeps its branch in combat",()=>{
  for(const key of Object.keys(CHARACTERS).filter(k=>k!=="journeyman")){
    for(const branch of [0,1]){
      const {units}=buildSetup([{key,level:10,branch}],["troll"]);
      assert.equal(units[0].branchIndex,branch);
      assert(existsSync(new URL(`../proto/media/advance/${key}-${branch}.webp`,import.meta.url)),key);
    }
  }
});

test("picks from the shared callings are set aside once, then new picks stay",()=>{
  const box=v=>({v,getItem(){return this.v},setItem(_,x){this.v=x}});
  const old=box(JSON.stringify({version:2,unlocked:["red"],history:[],J:null,advances:{red:1}}));
  const s=load(old);
  assert.deepEqual(s.advances,{});
  assert.deepEqual(s.oldAdvances,{red:1});
  s.advances.red=0; save(s,old);
  assert.deepEqual(load(old).advances,{red:0});
});
