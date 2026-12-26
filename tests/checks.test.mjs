import test from "node:test";
import assert from "node:assert/strict";
import {CHARACTERS,CLASSES} from "../proto/data.js";
import {SKILLS,TRADES,passes,odds,testers,attempt,levelBonus,LESSON} from "../proto/engine/checks.js";
import {TALES,TOWN_SCENES} from "../proto/content/story/encounters.js";
import {EVENTS} from "../proto/content/town.js";
import {settleTale} from "../proto/engine/tales.js";
import {settleTownEvent,previewTownEvent} from "../proto/engine/town.js";
import {FALLS,REGULARS,ARRIVALS,GIFTS,WATCH} from "../proto/content/story/falls.js";
import {falls,recordFall,fallScript,leaveGift,openGift,standOf} from "../proto/engine/falls.js";
import {buildSetup,simulate} from "../proto/sim.js";
import {load} from "../proto/engine/save.js";

const state=()=>({unlocked:["reginald"],history:[],relics:[],J:{seed:9,main:"reginald",party:["griselda","chester"],loc:"town",node:"customs",watch:0,done:{},flags:{},items:[],relics:[],hp:{},xp:{}}});
const scenes=[...Object.values(TALES),...Object.values(TOWN_SCENES)].flat();
const pair=x=>assert(Array.isArray(x) && x.length===2 && x.every(s=>typeof s==="string" && s.trim()));

test("Every class is good at something and every check names a real skill",()=>{
  for(const c of Object.keys(CLASSES)) assert.deepEqual(Object.values(TRADES[c]).sort(),[1,2],c);
  for(const s of Object.keys(SKILLS)) assert(Object.values(TRADES).some(t=>t[s]===2),s);
  for(const o of [...scenes.flatMap(s=>s.options),...EVENTS.customs.options.map(x=>x.dice??{})]) if(o.need) assert(SKILLS[o.skill] && o.need>=4 && o.need<=8);
});
test("The shown chance is the real chance, never certain and never hopeless",()=>{
  for(let mod=0;mod<=4;mod++) for(let need=4;need<=9;need++) {
    const hits=[1,2,3,4,5,6].filter(d=>passes(d,mod,need)).length;
    assert.equal(odds(mod,need),hits/6); assert(hits>=1 && hits<=5);
    if(mod) assert(odds(mod,need)>=odds(mod-1,need));
  }
  const {J}=state();
  for(const t of testers(J,"force",6)) for(let die=1;die<=6;die++) assert.equal(attempt(J,"force",6,die,t.who).ok,passes(die,t.mod,6));
});
test("Trade and level both help, and the best hero is offered first",()=>{
  const {J}=state();
  assert.equal(testers(J,"force",6)[0].who,"reginald"); assert.equal(testers(J,"wits",6)[0].who,"griselda");
  assert.equal(attempt(J,"wits",6,3).who,"griselda");
  const before=testers(J,"wits",6)[0].mod; J.xp.griselda=9999; assert.equal(testers(J,"wits",6)[0].mod,before+levelBonus(10));
  assert.equal(attempt(J,"wits",6,6,"nell"),null,"only the party can try");
});
test("A failed attempt hurts and teaches only the one who tried",()=>{
  const tale=scenes.find(s=>s.id==="overdue"), i=tale.options.findIndex(o=>o.need), s=state(); s.J.delve={fallen:[]};
  const r=settleTale(s,tale,i,()=>1,"chester");
  assert.equal(r.check.ok,false); assert.equal(r.check.who,"chester");
  assert(s.J.hp.chester<1); assert.equal(s.J.hp.reginald,undefined);
  assert.equal(s.J.xp.chester-s.J.xp.reginald,LESSON);
  const c=state(), sneak=previewTownEvent(c.J,"customs").options.findIndex(o=>o.need);
  assert.equal(settleTownEvent(c.J,"customs",sneak,()=>1,"nobody"),null); assert.equal(c.J.watch,0);
  settleTownEvent(c.J,"customs",sneak,()=>1,"griselda");
  assert.deepEqual(c.J.hp,{},"HP only exists inside a stage"); assert.deepEqual(c.J.items,["permit"]);
});
test("Lost stages tell the parlour story in order and leave one gift each",()=>{
  for(const s of [...FALLS,...REGULARS]) { pair(s.title); for(const [who,x] of s.lines) { assert(["me","lily","guest"].includes(who)); pair(x); } }
  Object.values(ARRIVALS).forEach(pair); Object.values(GIFTS).forEach(g=>{pair(g.label);pair(g.gain);}); pair(WATCH);
  const s=state(), seen=[];
  for(let n=0;n<FALLS.length+4;n++) {
    s.J={...state().J,over:{win:false}}; recordFall(s,n%2?["clerk","troll"]:["clerk"],"regret");
    const script=fallScript(s); seen.push(script.title[0]);
    assert.deepEqual(script.lines[0][1],ARRIVALS[n%2?"troll":"regret"]);
    assert.equal(standOf(s),n>=FALLS.length?.4:undefined);
    assert(!leaveGift(s,"gold")); assert(leaveGift(s,"lesson")); assert(!leaveGift(s,"map"));
    assert.equal(fallScript(s).title[0],script.title[0],"reading again shows the same scene");
  }
  assert.deepEqual(seen.slice(0,FALLS.length),FALLS.map(f=>f.title[0])); assert(new Set(seen).size===FALLS.length+REGULARS.length);
});
test("A gift helps exactly one ordinary stage",()=>{
  for(const id of Object.keys(GIFTS)) {
    const s=state(); s.J.over={}; recordFall(s,[],"marsh"); leaveGift(s,id);
    s.J={...state().J,daily:"2026-12-24"}; assert.equal(openGift(s),null);
    s.J=state().J; assert.equal(openGift(s),id);
    assert(id==="lesson"?s.J.study:id==="map"?s.J.charge===25:s.J.prep===50);
    s.J=state().J; assert.equal(openGift(s),null);
  }
  const old=load({getItem:()=>JSON.stringify({unlocked:["reginald"],history:[],J:null})}); assert.deepEqual(old.falls,{at:0,gift:null});
});
test("The visitor's watch lets the first hero who falls get up again, once",()=>{
  const run=(stand,lvl)=>simulate(buildSetup([{key:"hilda",hpPct:.4},{key:"nell"},{key:"red"}],["troll","brute","slinger"],{lvl}),{seed:1,lethal:true,stand});
  const rises=r=>r.frames.flatMap(f=>f.pops.filter(p=>p.text==="Second wind!").map(p=>f.units.find(u=>u.id===p.id)));
  const all=[4,5,6,7,8,9,10].map(n=>run(.4,n)); assert(all.some(r=>rises(r).length===1)); assert(all.every(r=>rises(r).length<=1));
  const up=all.flatMap(rises)[0]; assert.equal(up.hp,Math.round(up.maxHp*.4));
  assert([4,7,10].every(n=>!rises(run(undefined,n)).length));
});
