// Areas, stages, stars, new heroes and older saves.
import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS, FOES, RELICS } from "../proto/data.js";
import { TRAITS, TWISTS } from "../proto/content/traits.js";
import { AREAS, ORDER, TIERS, areaOf, cleared, dailyStage, extraOf, mightOf, nextStage, rate, record, stageLevel, stageMap, stageNo, stageOpen, stageXp, tierOpen, nextFinal } from "../proto/engine/areas.js";
import { chooseHero, draw, field, gainRelic, offerOf, promise, wear, waiting } from "../proto/engine/collection.js";
import { enter, nexts, step } from "../proto/path.js";
import { buildSetup, simulate } from "../proto/sim.js";
import { squad, teamOf } from "../proto/engine/squad.js";
import { load } from "../proto/engine/save.js";
import { REGIONS } from "../proto/engine/regions.js";

const fresh=(raw=null)=>load({getItem:()=>raw && JSON.stringify(raw)}), roll=seed=>i=>(Math.imul(seed*31+i,0x9e3779b1)>>>4);

test("five areas of seven stages, each two fights and one boss, on every difficulty",()=>{
  assert.equal(AREAS.length,5); assert.equal(new Set(ORDER).size,35); assert.equal(stageNo("marsh"),"1-7");
  for(const id of ORDER) for(const tier of TIERS.keys()) for(let n=0;n<6;n++) {
    const map=stageMap(fresh(),id,tier,roll(n)), foes=map.nodes.filter(x=>x.foes), d=enter({},map), walked=[];
    assert.deepEqual(foes.map(x=>x.kind),["fight","fight","end"],id); assert(map.nodes.length<=5);
    for(const x of foes) { assert(x.foes.length>=1 && x.foes.length<=3 && x.foes.every(k=>FOES[k]),id); if(x.trait!=="pack") assert.equal(new Set(x.foes).size,x.foes.length,id); }
    const [one,two]=foes; assert(TWISTS[two.trait] && !TWISTS[one.trait]); assert(two.foes.some(k=>!one.foes.includes(k)),id+" shows somebody new in the second fight");
    const boss=map.nodes.at(-1); assert(boss.foes.some(k=>FOES[k].boss) || boss.elite && TRAITS[boss.trait],id);
    while(nexts(d).length) { walked.push(step(d,nexts(d)[0].id).id); assert.equal(nexts(d).length,0,"a stop must be settled first"); d.open=false; }
    assert.equal(walked.at(-1),"end"); assert.equal(REGIONS[id].name.length,2);
  }
});
test("the second fight always has its own situation, and each one does what it says",()=>{
  const party=[{key:"hilda",level:6,styleIndex:0},{key:"chester",level:6,styleIndex:0},{key:"bardolph",level:6,styleIndex:0}], make=(foes,trait)=>buildSetup(party,foes,{lvl:6,trait}), of=s=>s.units.filter(u=>u.side);
  const foes=["mudOtter","mossLeech"], plain=of(make(foes)), run=(f,t)=>simulate(make(f,t),{seed:7,lethal:true});
  assert.equal(new Set(ORDER.slice(0,7).map(id=>stageMap(fresh(),id,0,roll(1)).nodes.find(n=>n.id==="two").trait)).size,4,"an area shows all four");
  const [big]=of(make(["mudOtter"],"giant")); assert(big.big && big.hp>plain[0].hp*2 && big.power>plain[0].power);
  assert(run(foes,"asleep").frames[1].units.filter(u=>u.id[0]==="e").every(u=>u.st.some(x=>x.k==="stun"))); assert(run(foes,"ambush").frames[1].units.filter(u=>u.id[0]==="e").every(u=>u.st.some(x=>x.k==="veil")));
  // No mix of heroes, hidden foes and seeds may stop a fight.
  const all=Object.keys(CHARACTERS); for(let n=0;n<600;n++) { const p=roll(n+9), three=[0,1,2].map(i=>({key:all[(p(1)+i*17)%all.length],level:20,branch:p(3+i)%2,styleIndex:p(6+i)%2,col:i,row:i})); const f=REGIONS[ORDER[p(9)%35]]; assert(simulate(buildSetup(three,Object.values(f.monsters).flat().slice(0,3),{lvl:20,might:20,trait:Object.keys(TWISTS)[n%4]}),{seed:n,lethal:true}).result); }
});
test("stages open one by one, and a harder run of an area opens with its last stage",()=>{
  const s=fresh(); assert.deepEqual(ORDER.filter(id=>stageOpen(s,id)),["reeds"]); assert(!stageOpen(s,"nowhere"));
  for(const [i,id] of ORDER.entries()) { assert(stageOpen(s,id)); assert.equal(nextStage(s).id,id); assert.equal(record(s,id,0,1),true); assert(!ORDER[i+2] || !stageOpen(s,ORDER[i+2])); }
  for(const a of AREAS) { assert(tierOpen(s,a,1)); assert(!tierOpen(s,a,2)); }
  assert.equal(record(s,"reeds",0,3),false); assert.equal(record(s,"reeds",0,1),false); assert.deepEqual(s.stages.reeds,[3]);
  assert.equal(record(s,"reeds",1,2),true); assert.deepEqual(s.stages.reeds,[3,2]);
});
test("levels, lessons and extras rise in a sensible order",()=>{
  ORDER.forEach((id,i)=>{ if(i) { assert(stageLevel(id)>=stageLevel(ORDER[i-1])); assert(stageXp(id)>stageXp(ORDER[i-1])); } assert(stageLevel(id,1)>=stageLevel(id) && mightOf(id,3)>mightOf(id,1)); });
  assert.equal(stageLevel("reeds"),1); assert.equal(rate([1,.6,.51]),3); assert.equal(rate([1,.6,.2]),2); assert.equal(rate([1,1,0]),1);
  const s=fresh(); assert.equal(extraOf(s,"lotus"),"captive"); s.unlocked.push("wick"); assert.notEqual(extraOf(s,"lotus"),"captive");
  assert.equal(extraOf(s,"mill"),"chest"); record(s,"mill",0,1); assert.equal(extraOf(s,"mill"),null);
});
test("at the suggested level a mixed party wins most stages but not all of them",()=>{
  const heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman"); let won=0, all=0;
  for(const [q,id] of ORDER.entries()) for(let n=0;n<8;n++) {
    const pick=roll(q*50+n), used=new Set(), left=[...heroes], level=stageLevel(id), hp={};
    const team=[0,1,2].map(z=>left.splice(pick(z)%left.length,1)[0]), relics=Object.keys(RELICS).slice(q%15,q%15+Math.min(3,Math.floor(q/7)));
    let ok=true;
    for(const node of stageMap({unlocked:["wick"]},id,0,pick).nodes.filter(x=>x.foes)) {
      used.clear(); const alive=team.filter(k=>hp[k]!==0), party=alive.map((key,z)=>{ let [col,row]=CHARACTERS[key].styles[z%2].home; while(used.has(col+","+row)) { row=(row+1)%3; if(used.has(col+","+row)) col=(col+1)%3; } used.add(col+","+row); return {key,level,branch:level>9?0:undefined,styleIndex:z%2,hpPct:hp[key]??1,col,row}; });
      const res=simulate(buildSetup(party,node.foes,{relics,lvl:level,might:mightOf(id),chief:node.elite,trait:node.trait}),{seed:q*9+n,lethal:true,relics});
      alive.forEach((k,i)=>hp[k]=res.units[i].alive ? Math.min(1,res.units[i].hp/res.units[i].maxHp+.35) : 0);
      if(res.result!=="victory") { ok=false; break; }
    }
    won+=ok; all++;
  }
  assert(won/all>.7 && won/all<.99,`${won}/${all}`);
});
test("the daily stage is the same all day and only visits open places",()=>{
  const s=fresh(); record(s,"reeds",0,1);
  for(let d=1;d<28;d++) { const date=`2027-01-${String(d).padStart(2,"0")}`, a=dailyStage(s,date,5); assert.deepEqual(dailyStage(s,date,5),a); assert(["reeds","lotus"].includes(a.id)); assert.equal(a.level,5); assert(Number.isFinite(a.might)); }
});
test("a new hero is chosen from three trades, settled at once, never twice",()=>{
  const s=fresh(); s.J.xp={reginald:940};
  for(let n=0;n<20;n++) {
    const keys=promise(s,"marsh",0,roll(n)); assert.equal(keys.length,3); assert.equal(new Set(keys.map(k=>CHARACTERS[k].cls)).size,3);
    assert(keys.every(k=>!s.unlocked.includes(k))); assert.deepEqual(offerOf(s).keys,keys);
    assert(!chooseHero(s,"reginald")); assert(chooseHero(s,keys[n%3])); assert(!chooseHero(s,keys[(n+1)%3])); assert.equal(offerOf(s),null);
  }
  assert.equal(new Set(s.unlocked).size,s.unlocked.length);
  while(promise(s,"marsh",0,roll(3)).length) assert(chooseHero(s,offerOf(s).keys[0]));
  assert.equal(s.unlocked.length,Object.keys(CHARACTERS).length-1);
  assert(s.J.xp[s.unlocked.at(-1)]>=400,"newcomers start close to the best hero");
});
test("the team is always three different heroes, and nothing changes inside a stage",()=>{
  const s=fresh(); assert.equal(teamOf(s.J).length,3); const [a,b,c]=teamOf(s.J), other=s.unlocked.find(k=>!teamOf(s.J).includes(k));
  assert(field(s,b,0)); assert.deepEqual(teamOf(s.J),[b,a,c]); assert(field(s,other,2)); assert.deepEqual(teamOf(s.J),[b,a,other]); assert(!field(s,"nell",0)); assert(!field(s,b,0));
  s.J.delve={fallen:[a]}; assert(!field(s,c,0)); assert.deepEqual(squad(s.J),[b,other]); s.J.delve=null; assert.deepEqual(squad(s.J),[b,a,other]);
});
test("relics are kept for good, three worn at a time",()=>{
  const s=fresh(), all=draw(s,5,roll(4)); assert.equal(new Set(all).size,5); all.forEach(k=>assert(gainRelic(s,k))); assert(!gainRelic(s,all[0]));
  assert.deepEqual(s.J.relics,all.slice(0,3)); assert(!wear(s,all[4])); assert(wear(s,all[0])); assert(wear(s,all[4])); assert.deepEqual(s.J.relics,[all[1],all[2],all[4]]);
  assert(wear(s,all[0],1)); assert.deepEqual(s.J.relics,[all[1],all[0],all[4]]); assert(!wear(s,all[2],7)); s.J.delve={}; assert(!wear(s,all[2],0)); s.J.delve=null;
  assert(draw(s,99,roll(1)).every(k=>RELICS[k] && !all.includes(k)));
});
test("older saves keep what was earned, and moving in happens once",()=>{
  const old={version:2,seed:8,unlocked:["reginald","griselda","bardolph","chester","hilda","nell"],journeys:9,seals:{marsh:2},wary:["nell"],history:[{win:true,route:"bridge"},{win:true,route:"regret"},{win:true,route:"reeds"},{win:false,route:"press"},{win:true,route:"press",daily:"2026-12-01"}],
    J:{main:"nell",party:["hilda"],curve:2,xp:{nell:940,hilda:500},relics:["fang","pen","bell","pie"],watch:5,loc:"delve",delve:{region:"marsh",floor:2},hp:{nell:.2}}};
  const s=fresh(old);
  assert.deepEqual(s.stages.marsh,[1,1,1]); assert(cleared(s,"regret") && cleared(s,"reeds") && !cleared(s,"press"));
  assert.deepEqual(teamOf(s.J).slice(0,2),["nell","hilda"]); assert.equal(teamOf(s.J).length,3); assert.equal(s.J.xp.nell,940); assert.equal(s.J.delve,null); assert.deepEqual(s.J.hp,{});
  assert.deepEqual(s.relics,["fang","pen","bell","pie"]); assert.equal(s.J.relics.length,3); assert.equal(s.offers.length,2); assert(stageOpen(s,ORDER[ORDER.indexOf("regret")+1]));
  const again=fresh(JSON.parse(JSON.stringify(s))); assert.deepEqual(again,s);
  assert.equal(teamOf(fresh({version:2,seed:1,unlocked:["reginald","griselda","bardolph","chester","hilda"],history:[],J:null}).J).length,3);
});
test("the three who wait at the end of an area are the three who are offered",()=>{
  const s=fresh(), f=nextFinal(s); assert.deepEqual([f.area,f.id,f.tier],["marsh",AREAS[0].final,0]); assert.equal(f.left,7);
  const three=[...waiting(s,f.area,0,roll(3))]; assert.equal(three.length,3); assert.deepEqual(waiting(s,f.area,0,roll(9)),three);
  s.unlocked.push(three[1]); const next=[...waiting(s,f.area,0,roll(5))]; assert.equal(next.length,3); assert(next.includes(three[0]) && next.includes(three[2]) && !next.includes(three[1]));
  assert.deepEqual(promise(s,f.area,0,roll(1)),next); assert.equal(s.eyeing,undefined); assert.deepEqual(offerOf(s).keys,next); assert(waiting(s,"coast",0,roll(2)).every(k=>!next.includes(k)));
});
