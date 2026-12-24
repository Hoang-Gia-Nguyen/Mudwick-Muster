import test from "node:test";
import assert from "node:assert/strict";
import {CHARACTERS,CLASSES,KEYWORDS} from "../proto/data.js";
import {HABITS,PAIRS,TRADESTALK} from "../proto/content/story/bonds.js";
import {pairOf,pairsOf,shareWin,bondOf,hearts,wantsTalk,talkOf,agree,habitsIn,TALK_AT,CLOSE_AT} from "../proto/engine/bonds.js";
import {buildSetup,simulate} from "../proto/sim.js";
import {load,save} from "../proto/engine/save.js";

const pair=x=>assert(Array.isArray(x) && x.length===2 && x.every(s=>typeof s==="string" && s.trim()));
const state=()=>({unlocked:["reginald"],history:[],J:{main:"reginald",party:["griselda","chester"]}});
const win=(s,n,keys=["reginald","griselda"])=>{for(let i=0;i<n;i++) shareWin(s,keys);};

test("Any two heroes have a talk, in both languages, with two real habits",()=>{
  const ids=Object.keys(CHARACTERS), used=new Set();
  for(const p of pairsOf(ids)) { const t=talkOf(p); assert(t?.lines?.length===4,p); used.add(t.title[0]); assert.deepEqual([t.a,t.b].sort().join("+"),p); }
  for(const t of [...Object.values(PAIRS),...Object.values(TRADESTALK)]) {
    pair(t.title); assert(used.has(t.title[0]),t.title[0]); assert.equal(new Set(t.habits).size,2); t.habits.forEach(h=>assert(HABITS[h],h));
    for(const [who,x] of t.lines) { assert(["a","b"].includes(who)); pair(x); assert.doesNotMatch(x.join(),/[{}]/); }
  }
  assert.equal(Object.keys(TRADESTALK).length,28);
  for(const k of Object.keys(PAIRS)) for(const id of k.split("+")) assert(CHARACTERS[id],id);
  for(const h of Object.values(HABITS)) { pair(h.name); for(const x of [h.text,h.more]) { pair(x); for(const [,k] of x.join().matchAll(/\[\[([^\]]+)\]\]/g)) assert(KEYWORDS[k],k); } }
});
test("Shared wins open one talk, then a stronger habit, and only the survivors count",()=>{
  const s=state(), p=pairOf("reginald","griselda");
  assert.deepEqual(shareWin(s,["reginald","griselda"]),[]); assert.equal(agree(s,p,"cover"),false,"too early");
  assert.deepEqual(shareWin(s,["griselda","reginald"]),[p]); assert(wantsTalk(s,p)); assert.equal(TALK_AT,2);
  assert.equal(agree(s,p,"side"),false,"not one of their two habits"); assert(agree(s,p,"cover")); assert(!wantsTalk(s,p));
  assert.equal(habitsIn(s,["reginald","griselda"])[0].close,false);
  win(s,CLOSE_AT-3); assert.deepEqual(shareWin(s,["reginald","griselda"]),[p]); assert.equal(hearts(bondOf(s,p)),2);
  assert.equal(habitsIn(s,["reginald","griselda","chester"])[0].close,true); assert.equal(habitsIn(s,["reginald","chester"]).length,0);
  assert.equal(bondOf(s,pairOf("reginald","chester")).wins,0);
  s.J.encounter={}; assert.equal(agree(s,p,"relay"),false,"not in the middle of a fight"); delete s.J.encounter; assert(agree(s,p,"relay"));
  s.J.daily="2026-01-01"; assert.deepEqual(habitsIn(s,["reginald","griselda"]),[]);
});
test("Bonds survive a save, and an old save opens without them",()=>{
  let raw=JSON.stringify({unlocked:["reginald"],history:[],J:null}); const box={getItem:()=>raw,setItem:(_,v)=>{raw=v;}};
  const s=load(box); assert.deepEqual(s.bonds,{}); win(s,3); save(s,box); assert.equal(load(box).bonds[pairOf("reginald","griselda")].wins,3);
});
const fight=(habits,seed=3,place={})=>simulate(buildSetup([{key:"reginald",isMain:true,col:2,row:1,...place},{key:"griselda",col:1,row:1,styleIndex:1},{key:"hilda",col:2,row:2}],["troll","slinger","brute"],{lvl:7}),{seed,habits});
const says=(r,re)=>r.frames.flatMap(f=>f.log).filter(l=>re.test(l)).length;
test("Each habit does what its card says, at most once where it says so",()=>{
  const h=(habit,close=false)=>[{between:["griselda","reginald"],habit,close}];
  let cover=0,avenge=0,relay=0;
  for(let seed=1;seed<30;seed++) {
    const c=says(fight(h("cover"),seed),/ covers /), a=says(fight(h("avenge",true),seed),/ wants payback for /);
    assert(c<=2 && a<=2); cover+=c; avenge+=a; relay+=says(fight(h("relay"),seed),/ passes the energy on /);
  }
  assert(cover && avenge && relay);
  const base=fight([]).units, near=fight(h("side"));
  assert.equal(says(near,/ start side by side/),1); assert.equal(says(fight(h("side"),3,{col:0,row:2}),/ start side by side/),0);
  assert.deepEqual(fight([]).units.map(u=>u.hp),base.map(u=>u.hp)); assert.deepEqual(fight(h("cover")).units.map(u=>u.hp),fight(h("cover")).units.map(u=>u.hp));
  assert.equal(simulate(buildSetup([{key:"reginald"},{key:"hilda"}],["clerk"],{}),{seed:2,habits:h("side")}).result.length>0,true,"a missing friend is harmless");
});
