import test from "node:test";
import assert from "node:assert/strict";
import {CHARACTERS,FOES} from "../proto/data.js";
import {RELICS,FAMILIES,matches} from "../proto/content/relics.js";
import {buildSetup,simulate,foeAims,LEADER_HP} from "../proto/sim.js";
import {REGIONS} from "../proto/engine/regions.js";
import {TRAITS} from "../proto/content/traits.js";
import {LEVELS,levelAt,progressAt,arenaXp,ARENA_LEVEL,convertXp,evenLevels} from "../proto/engine/levels.js";
import {load} from "../proto/engine/save.js";
import {recap,threats} from "../proto/insight.js";

const TEAM=[{key:"reginald",isMain:true},{key:"griselda"},{key:"hilda"}], FOE=["brawler","slinger","clerk"];
const fight=(relics=[],options={},team=TEAM,foes=FOE,lvl=1)=>simulate(buildSetup(team,foes,{relics,lvl}),{seed:9,lethal:true,...options});
const pops=result=>result.frames.flatMap(f=>f.pops.map(p=>({...p,actor:f.actor})));
const start=result=>result.frames.find(f=>f.kind==="note")?.units.filter(u=>u.id[0]==="p") ?? [];
const has=(u,k)=>u.st.some(s=>s.k===k);

test("Every relic is bilingual, belongs to a family and changes some battle",()=>{
  assert.ok(Object.keys(RELICS).length>=20);
  for(const [id,r] of Object.entries(RELICS)) {
    assert.ok(FAMILIES[r.fam] && r.name && r.text && r.vi[0] && r.vi[1],id);
    const changed=[1,2,3,4,5].some(seed=>[false,true].some(night=>["reginald","chester","griselda"].some(main=>{
      const team=[{key:main,isMain:true},{key:"hilda"},{key:"bardolph"}], foes=["netter","toad","memo"], o={seed,night};
      return JSON.stringify(fight([id],o,team,foes,4).units)!==JSON.stringify(fight([],o,team,foes,4).units);
    })));
    assert.ok(changed,id);
  }
});
// The point of a relic is to be seen working, so each one has to show itself in ordinary fights.
test("Every relic shows itself at work, only for heroes who carry it",()=>{
  const teams=[["reginald","griselda","hilda"],["chester","bardolph","nell"],["griselda","reginald","bardolph"],["hilda","chester","red"]];
  const runs=(relics,lvl)=>teams.flatMap(ks=>[1,2,3].map(seed=>simulate(buildSetup(ks.map((key,i)=>({key,isMain:!i})),["brute","netter","slinger"],{relics,lvl}),{seed,relics,lethal:true})));
  const sparks=r=>r.frames.flatMap(f=>f.sparks??[]);
  for(const id of Object.keys(RELICS)) {
    const all=[...runs([id],3),...runs([id],6)];
    assert.ok(all.filter(r=>sparks(r).length).length>=(id==="candle"?1:5),id);
    assert.ok(all.every(r=>sparks(r).every(s=>s.id===id && r.units.some(u=>u.id===s.unit))),id);
  }
  assert.ok(runs([],5).every(r=>!sparks(r).length));
});
test("Relics do what their text says",()=>{
  const shown=(r,id)=>r.frames.flatMap(f=>(f.sparks??[]).filter(s=>s.id===id));
  const deaf=fight(["earplugs"],{},TEAM,["brute","netter","slinger"],4); assert.ok(shown(deaf,"earplugs").length<=3);
  const seals=fight(["fang"]); assert.ok(shown(seals,"fang").length<=3);
  const spoons=fight(["spoon"],{},TEAM,["netter","memo","clerk"],3); for(const id of ["p0","p1","p2"]) assert.ok(shown(spoons,"spoon").filter(s=>s.unit===id).length<=2);
  const note=fight(["bell"]).frames.find(f=>f.kind==="note"); assert.equal(note.units[0].gauge,100); assert.equal(note.units[1].gauge,65);
});
test("Opening relics apply to heroes only",()=>{
  assert.ok(start(fight(["umbrella"])).every(u=>has(u,"ward")));
  assert.ok(start(fight(["drum"])).every(u=>has(u,"haste")));
  const foes=fight(["umbrella","drum"]).frames.find(f=>f.kind==="note").units.filter(u=>u.id[0]==="e");
  assert.ok(foes.every(u=>!u.st.length));
});
test("Relics that work together are pointed out both ways",()=>{
  assert.deepEqual(matches("needles",["umbrella","fang"]),["umbrella"]);
  for(const a of Object.keys(RELICS)) {
    assert.deepEqual(matches(a,[a]),[]);
    for(const b of Object.keys(RELICS)) assert.equal(matches(a,[b]).length,matches(b,[a]).length);
  }
  assert.ok(Object.keys(RELICS).filter(a=>matches(a,Object.keys(RELICS)).length).length>=18);
});
test("Close-range leaders are sturdier, and only as leaders",()=>{
  for(const [key,c] of Object.entries(CHARACTERS)) {
    const hp=isMain=>buildSetup([{key,isMain}],["clerk"]).units[0].maxHp;
    assert.equal(hp(true),Math.round(c.hp*(1+(LEADER_HP[c.cls]??0))));
    assert.equal(hp(false),c.hp);
  }
});
test("A leader gets one second wind per battle, and none when alone",()=>{
  const leaders=["reginald","chester","hilda","wick","griselda","bardolph"];
  const hard=friends=>leaders.flatMap(key=>[3,6].map(lvl=>fight([],{},[{key,isMain:true},...friends],["troll","brute","slinger"],lvl)));
  const together=hard([{key:"nell"},{key:"red"}]), alone=hard([]);
  const winds=r=>pops(r).filter(p=>p.text==="Second wind!");
  assert.ok(together.some(r=>winds(r).length===1));
  assert.ok(together.every(r=>winds(r).length<=1 && winds(r).every(p=>p.id==="p0")));
  assert.ok(alone.every(r=>!winds(r).length));
  // The rule itself stands: a fallen leader still ends the journey.
  assert.ok(alone.some(r=>r.result==="mainDied"));
});
test("Each level costs more, and the Arena stops teaching",()=>{
  for(let n=2;n<LEVELS.length;n++) assert.ok(LEVELS[n]-LEVELS[n-1]>LEVELS[n-1]-LEVELS[n-2]);
  assert.equal(levelAt(),1); assert.equal(levelAt(39),1); assert.equal(levelAt(40),2); assert.equal(levelAt(940),10); assert.equal(levelAt(9999),20);
  assert.equal(progressAt(20),50); assert.equal(progressAt(9999),100);
  let xp=0; for(let i=0;i<50;i++) xp+=arenaXp(xp,50);
  assert.equal(levelAt(xp),ARENA_LEVEL);
  assert.equal(arenaXp(LEVELS[6],50),0);
});
test("Journeys saved with the old levels keep the level they had",()=>{
  for(let old=0;old<500;old++) assert.equal(levelAt(convertXp(old)),Math.min(10,1+Math.floor(old/40)));
  const raw=JSON.stringify({unlocked:["reginald"],history:[],J:{main:"reginald",xp:{reginald:130}}});
  const once=load({getItem:()=>raw}), twice=load({getItem:()=>JSON.stringify(once)});
  assert.equal(levelAt(once.J.xp.reginald),4);
  assert.deepEqual(twice.J.xp,once.J.xp);
});
test("The warning about who can be hit right away matches the first blow",()=>{
  let right=0, seen=0;
  for(const foe of Object.keys(FOES)) for(const main of ["reginald","griselda","chester"]) {
    const setup=buildSetup([{key:main,isMain:true},{key:"hilda"},{key:"bardolph"}],[foe]);
    const aim=foeAims(setup)[0];
    assert.ok(setup.units.some(u=>u.id===aim.to && !u.side));
    if(!aim.now) continue;
    // Let the foe act first, from exactly the field the player was shown.
    setup.units.at(-1).charge=100;
    const first=simulate(setup,{seed:3}).frames.find(f=>f.actor==="e0");
    if(first.kind!=="attack") continue;
    seen++; if(first.pops.some(p=>p.id===aim.to)) right++;
  }
  assert.ok(seen>5); assert.equal(right,seen);
});
test("The recap names real units, adds up, and speaks both languages",()=>{
  const vi=(en,v)=>v, en=e=>e;
  let losses=0;
  for(const main of ["reginald","chester","hilda","wick","griselda"]) for(const [foes,lvl] of [[["clerk"],1],[["troll","brute","slinger"],7]]) {
    const setup=buildSetup([{key:main,isMain:true},{key:"nell"},{key:"red"}],foes,{lvl}), result=simulate(setup,{seed:5,lethal:true});
    const sum=(side,k)=>result.units.filter(u=>u.side===side).reduce((n,u)=>n+u[k],0);
    assert.equal(sum(0,"dealt"),sum(1,"taken")); assert.equal(sum(1,"dealt"),sum(0,"taken"));
    const info={foeLevel:lvl,partyLevel:1,night:false}, lines=recap(setup,result,info,vi);
    assert.ok(lines.length>=1 && lines.length<=3);
    assert.equal(recap(setup,result,info,en).length,lines.length);
    assert.ok(!/NaN|undefined|null/.test(lines.join()+recap(setup,result,info,en).join()));
    if(result.result==="mainDied") { losses++; assert.match(lines.join(),/Địch cấp 7/); }
  }
  assert.ok(losses>0);
  const setup=buildSetup(TEAM,FOE), after=threats(setup,foeAims(setup));
  assert.equal(Object.values(after).flatMap(t=>[...t.now,...t.soon]).length,FOE.length);
});
test("Levels go on after the Advance, up to 20, and each step past it is felt",()=>{
  assert.equal(LEVELS.length,20);
  const unit=level=>buildSetup([{key:"hilda",isMain:true,level}],["clerk"]).units[0];
  for(let n=2;n<=20;n++) assert.ok(unit(n).maxHp>unit(n-1).maxHp && unit(n).power>unit(n-1).power);
  assert.ok(unit(15).gauge>unit(14).gauge); assert.ok(!unit(19).legend && unit(20).legend);
  const party=["hilda","nell","red"].map((key,i)=>({key,isMain:!i,level:20,branch:0}));
  const seen=[1,2,3,4].some(seed=>simulate(buildSetup(party,["troll","brute","slinger"],{lvl:20}),{seed,lethal:true}).frames.some(f=>f.kind==="ult"&&f.pops.some(p=>p.text==="Legend")));
  assert.ok(seen);
});
test("An even match lifts foes to the leader, never lowers them, and stays out of daily journeys",()=>{
  const place={advice:4}, s={J:{}};
  assert.equal(evenLevels(s,3,place),0); assert.equal(evenLevels(s,9,place),0); assert.equal(evenLevels(s,12,place),8);
  assert.equal(evenLevels({J:{},even:true},9,place),5); assert.equal(evenLevels({J:{},even:true},4,{advice:7}),0);
  assert.equal(evenLevels({J:{relics:["fang","pie"]},even:true},9,place),7); assert.equal(evenLevels({J:{relics:["fang"]},even:false},9,place),0);
  assert.equal(evenLevels({J:{relics:["fang"]},even:false},15,REGIONS.reunion),1);
  const risen={J:{main:"hilda",party:["finn","nell"],xp:{hilda:1000,finn:1000,nell:100}},advances:{hilda:0,nell:1},even:true};
  assert.equal(evenLevels(risen,10,place),8); assert.equal(evenLevels({...risen,even:false},10,place),0); assert.equal(evenLevels({...risen,even:false},10,place,true),8);
  assert.equal(evenLevels({...risen,even:false},15,REGIONS.reunion),2);
  assert.equal(evenLevels({J:{},even:false},20,place),0); assert.equal(evenLevels({J:{daily:"x"},even:true},20,place),0);
});
test("Every foe trait does what its text says",()=>{
  const party=["reginald","nell","red"].map((key,i)=>({key,isMain:!i,level:12,branch:0})), foes=["brute","netter","toad"];
  const run=(trait,seed)=>simulate(buildSetup(party,foes,{lvl:12,trait}),{seed,lethal:true}), all=t=>[1,2,3,4,5,6].map(s=>run(t,s));
  const seen=(t,text)=>all(t).some(r=>r.frames.some(f=>f.pops.some(p=>p.text===text&&p.id[0]==="e")));
  for(const t of Object.keys(TRAITS)) assert.ok(run(t,1).frames.some(f=>f.pops.some(p=>p.text===TRAITS[t].name[0])),t);
  assert.ok(run("bulwark",1).frames[1].units.filter(u=>u.id[0]==="e").every(u=>u.st.some(s=>s.k==="ward")));
  assert.ok(seen("vengeful","Payback")); assert.ok(seen("thorny","Prickly"));
  const speed=t=>buildSetup(party,foes,{lvl:12,trait:t}).units.filter(u=>u.side).map(u=>u.speed), plain=speed(null);
  assert.ok(speed("swift").every((s,i)=>s>plain[i]));
  assert.ok(buildSetup(party,foes,{trait:"drilled"}).units.filter(u=>u.side&&u.skill).every(u=>u.scd===0));
  assert.ok(all("regrow").some(r=>r.frames.some(f=>f.pops.some(p=>p.kind==="heal"&&p.id[0]==="e"))));
  assert.ok(!run(undefined,1).frames.some(f=>f.pops.some(p=>p.kind==="trait")));
});
