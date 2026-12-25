// The heroes stay close enough in strength that the leader you are offered does not decide the journey.
import test from "node:test";
import assert from "node:assert/strict";
import {CHARACTERS,KEYWORDS,TRAITS,CLASSES} from "../proto/data.js";
import {buildSetup,simulate,GUARD} from "../proto/sim.js";

const heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman");
const FIGHTS=[[["editor","columnist","knight"],10,10],[["troll","netter","slinger"],2,3],[["crownedLichBishop","candleSkull","tombSpider"],4,5],[["gargoyle","memo","bat"],7,6],[["redpen","extra","typo"],10,9]];
function field(keys,style,level) {
  const used=new Set();
  return keys.map((key,q)=>{ let [c,r]=CHARACTERS[key].styles[style].home;
    for(let t=0;t<12&&used.has(c+","+r);t++) { r=(r+1)%3; if(t%3===2) c=(c+1)%3; }
    used.add(c+","+r); return {key,isMain:!q,level,styleIndex:style,hpPct:.85,col:c,row:r}; });
}
test("Every hero can lead: none far below or above the rest",()=>{
  const rate={}; let seed=5; const next=()=>(seed=Math.imul(seed^seed>>>15,2246822519)+0x6D2B79F5>>>0)>>>8;
  for(const lead of heroes) { let won=0;
    for(const [foes,lvl,level] of FIGHTS) for(let i=0;i<40;i++) {
      const team=[lead]; while(team.length<3) { const k=heroes[next()%heroes.length]; if(!team.includes(k)) team.push(k); }
      won+=simulate(buildSetup(field(team,i%2,level),foes,{lvl}),{seed:i,lethal:true}).result==="victory";
    }
    rate[lead]=won/(FIGHTS.length*40);
  }
  const mean=Object.values(rate).reduce((a,b)=>a+b)/heroes.length;
  for(const [k,r] of Object.entries(rate)) assert.ok(Math.abs(r-mean)<.2,`${k} wins ${Math.round(r*100)}%, the average is ${Math.round(mean*100)}%`);
});
test("Both fight styles of a hero are worth picking",()=>{
  let seed=9; const next=()=>(seed=Math.imul(seed^seed>>>15,2246822519)+0x6D2B79F5>>>0)>>>8;
  for(const hero of heroes) { const won=[0,0]; let n=0;
    for(const [foes,lvl,level] of FIGHTS) for(let i=0;i<40;i++) {
      const team=[hero]; while(team.length<3) { const k=heroes[next()%heroes.length]; if(!team.includes(k)) team.push(k); }
      if(i%2) [team[0],team[1]]=[team[1],team[0]];
      n++; for(const style of [0,1]) { // the same friends, places and dice for both; only this hero changes
        const party=field(team,0,level), me=party.find(p=>p.key===hero), [col,row]=CHARACTERS[hero].styles[style].home, there=party.find(p=>p!==me && p.col===col && p.row===row);
        if(there) [there.col,there.row]=[me.col,me.row];
        Object.assign(me,{col,row,styleIndex:style});
        won[style]+=simulate(buildSetup(party,foes,{lvl}),{seed:i,lethal:true}).result==="victory";
      }
    }
    assert.ok(Math.abs(won[0]-won[1])/n<.17,`${hero}: ${won.map(w=>Math.round(w/n*100)+"%").join(" and ")}`);
  }
});
test("Every class has a trait in both languages, and Guard does what it says",()=>{
  for(const c of Object.keys(CLASSES)) { const k=KEYWORDS[TRAITS[c]]; assert.ok(k.en && k.vi,c); }
  for(const text of [KEYWORDS.Guard.en,KEYWORDS.Guard.vi]) assert.ok(text.includes(Math.round((1-GUARD)*100)+"%"));
  const hurt=cls=>{ const s=buildSetup([{key:"reginald",isMain:true,col:2,row:1}],["brute"]); s.units[0].cls=cls; const f=simulate(s,{seed:1}).frames.find(x=>x.actor==="e0" && x.hurt.includes("p0")); return s.units[0].maxHp-f.units[0].hp; };
  assert.ok(Math.abs(hurt("Brandisher")/hurt("Plinker")-GUARD)<.1);
});
test("Sir Reginald covers the most hurt friend from where he stands",()=>{
  const s=buildSetup([{key:"reginald",isMain:true,styleIndex:1,col:1,row:1},{key:"nell",col:0,row:0},{key:"finn",col:0,row:2,hpPct:.4}],["brawler"]);
  const f=simulate(s,{seed:1}).frames.find(x=>x.actor==="p0" && x.kind==="skill");
  const has=(id,k)=>f.units.find(u=>u.id===id).st.some(x=>x.k===k);
  assert.ok(has("p0","ward")&&has("p0","taunt")&&has("p2","ward")&&!has("p1","ward"));
});
