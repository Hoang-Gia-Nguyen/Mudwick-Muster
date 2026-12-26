// Every hero has a specialty of their own: written in both languages, unlike any other, and at work in real fights.
import test from "node:test"; import assert from "node:assert/strict";
import { CHARACTERS, FOES } from "../proto/data.js"; import { FORTES, forteOf } from "../proto/content/fortes.js"; import { buildSetup, simulate } from "../proto/sim.js";
const heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman"), rooms=[["troll","netter","slinger"],["editor","columnist","knight"],["toad","netter","brute"],["gargoyle","memo","bat"]];
const battle=(keys,foes,seed,lvl=8)=>simulate(buildSetup(keys.map((key,i)=>({key,isMain:!i,level:8,styleIndex:seed%2,col:[2,1,0][i],row:i})),foes,{lvl}),{seed,lethal:true});
test("every hero has one, and no two share a name, a tag or a rule",()=>{
  assert.deepEqual(Object.keys(FORTES).sort(),[...heroes].sort());
  for(const part of ["name","tag","text"]) for(const l of [0,1]) assert.equal(new Set(heroes.map(k=>forteOf(k)[part][l])).size,heroes.length,part+l);
  for(const k of heroes) { const f=forteOf(k); for(const l of [0,1]) { assert.match(f.text[l],/[.!?]$/,k); assert(f.tag[l].length<=34,`${k}: ${f.tag[l]}`); } }
});
test("every specialty works in ordinary fights",()=>{
  const idle=[];
  for(const [n,k] of heroes.entries()) { let fired=0;
    for(let i=0;i<48 && !fired;i++) { const mates=[1,2].map(z=>heroes[(n+z*7+i*5)%heroes.length]); if(mates[0]===mates[1] || mates.includes(k)) continue; fired+=battle([k,...mates],rooms[i%4],i+1,i%3?8:12).units.find(u=>u.key===k).fired??0; }
    if(!fired) idle.push(k); }
  assert.deepEqual(idle,[]);
});
test("the numbers in the text are the numbers in the rule",()=>{
  for(const k of heroes) { const f=forteOf(k), nums=l=>(f.text[l].match(/\d+/g)??[]).map(Number).sort((a,b)=>a-b);
    assert.deepEqual(nums(0).filter(n=>n>3),nums(1).filter(n=>n>3),k);
    for(const rule of f.rules??[]) for(const [,n] of JSON.stringify(rule).matchAll(/(?:hit|crash|grow|rev|cure|gnaw)(\d+)/g)) assert(nums(0).includes(+n) || +n===70,`${k}: ${n} is not in the text`); }
});
test("nobody is left behind on the field twice, and the dead stay down unless someone raises them",()=>{
  for(let i=0;i<60;i++) { const r=battle([heroes[i%56],heroes[(i*3+9)%56],heroes[(i*5+22)%56]].filter((k,z,a)=>a.indexOf(k)===z),rooms[i%4],i);
    for(const [q,fr] of r.frames.entries()) { const live=fr.units.filter(u=>u.alive); assert.equal(new Set(live.map(u=>u.col+","+u.row)).size,live.length);
      if(q) for(const u of live) { const was=r.frames[q-1].units.find(x=>x.id===u.id); if(was && !was.alive) assert(fr.pops.some(p=>p.id===u.id && p.text==="Back on their feet!"),"risen without a word"); } } }
});
