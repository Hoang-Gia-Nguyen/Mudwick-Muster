import test from "node:test"; import assert from "node:assert/strict";
import { rehearse } from "../proto/engine/rehearse.js"; import { lesson, ENOUGH } from "../proto/engine/lesson.js"; import { lessonLine, recap } from "../proto/insight.js";
import { buildSetup, simulate } from "../proto/sim.js"; import { CHARACTERS } from "../proto/data.js";
const words={name:k=>CHARACTERS[k].name,style:(k,i)=>CHARACTERS[k].styles[i].name}, vi=(en,v)=>v, en=x=>x;
const party=(hp=1)=>[{key:"griselda",isMain:true,level:2,styleIndex:0,hpPct:hp,col:2,row:0},{key:"hilda",level:2,styleIndex:0,hpPct:hp,col:0,row:1},{key:"bardolph",level:2,styleIndex:0,hpPct:hp,col:0,row:2}];
const run=(lvl,foes,p=party(),seed=5)=>{const make=q=>buildSetup(q,foes,{lvl,relics:[]}),opts={seed,lethal:true,relics:[]}; return {make,opts,p,l:lesson(make,p,opts)};};
test("the change it names really wins more, and nothing is touched",()=>{
  let named=0,holds=0;
  for(const lvl of [1,2,3,4,5]) for(const foes of [["toad","netter","slinger"],["brute","netter"],["troll"]]) for(const hp of [1,.4]) {
    const p=party(hp), copy=JSON.stringify(p), {make,opts,l}=run(lvl,foes,p); assert.equal(JSON.stringify(p),copy);
    assert.equal(l.base,rehearse(()=>make(p),opts).wins);
    if(l.best) { named++; assert(l.best.wins>=l.base+ENOUGH); assert.equal(l.best.wins,rehearse(()=>make(l.best.party),opts).wins); if(rehearse(()=>make(l.best.party),opts,30,500).wins>rehearse(()=>make(p),opts,30,500).wins) holds++; assert.equal(new Set(l.best.party.map(x=>x.col+","+x.row)).size,3); assert.equal(l.best.party.filter(x=>x.isMain).length,1); }
    for(const tr of [vi,en]) assert.doesNotMatch(lessonLine(l,words,tr),/undefined|null|NaN/);
  }
  assert(named>=5,String(named)); assert(holds>=named*.9,`${holds}/${named} hold in fights it never saw`);
});
test("bad luck and hopeless fights are called what they are",()=>{
  assert.match(lessonLine({base:24,runs:30,best:null},words,vi),/Suýt thắng.*24/); assert.match(lessonLine({base:0,runs:30,best:null},words,vi),/thêm cấp/);
  const {make,p,opts,l}=run(25,["troll","brute","netter"]); assert.equal(l.best,null);
  const lines=recap(make(p),simulate(make(p),opts),{taught:lessonLine(l,words,vi)},vi); assert.equal(lines.length,2); assert.equal(lines[0],lessonLine(l,words,vi));
});
