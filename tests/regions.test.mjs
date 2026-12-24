import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { CHARACTERS, FOES, RELICS, ITEMS, STORIES } from "../proto/data.js";
import { REGIONS, lastFloor, regionOf } from "../proto/engine/regions.js";
import { branchesOf, branchOf } from "../proto/content/advance.js";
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
