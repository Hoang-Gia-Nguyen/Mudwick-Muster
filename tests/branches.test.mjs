// Both callings of a hero are worth choosing: over the same fights, neither wins far more often than the other.
import test from "node:test"; import assert from "node:assert/strict";
import { CHARACTERS } from "../proto/data.js"; import { buildSetup, simulate } from "../proto/sim.js"; import { HERO_BRANCHES } from "../proto/content/advance.js"; import { genMap, poolOf } from "../proto/path.js"; import { REGIONS } from "../proto/engine/regions.js";
const mix=(...a)=>{let x=2166136261;for(const c of a.join(":"))x=Math.imul(x^c.charCodeAt(0),16777619);x^=x>>>13;return Math.imul(x,1540483477)>>>1};
// Fights as the game deals them, from three places. A handful of fixed fights says more about those foes than about the calling.
const room=i=>{ const g=REGIONS[["marsh","regret","press"][mix(i,"g")%3]], d=genMap(mix(i,"m"),1,{pool:poolOf(g,1),rows:6,wild:true,boss:g.guardian??"troll",guards:g.guards??["netter"]}), n=d.nodes.filter(x=>x.foes); return n[mix(i,"n")%n.length].foes; };
test("neither calling of a hero is far behind the other",()=>{
  const heroes=Object.keys(HERO_BRANCHES).filter(k=>CHARACTERS[k]), N=300, rooms=Array.from({length:N},(_,i)=>room(i)), wide=[]; let won=0, all=0;
  for(const hero of heroes) { const wins=[0,0], mates=heroes.filter(k=>k!==hero);
    for(let i=0;i<N;i++) { const a=mates[mix(i,"a")%mates.length], b=mates.filter(k=>k!==a)[mix(i,"b")%(mates.length-1)], keys=[a,b]; keys.splice(i%3,0,hero);
      for(const branch of [0,1]) { const used=new Set(), party=keys.map((key,z)=>{ const styleIndex=mix(i,z)%2; let [col,row]=CHARACTERS[key].styles[styleIndex].home; while(used.has(col+","+row)) { row=(row+1)%3; if(used.has(col+","+row)) col=(col+1)%3; } used.add(col+","+row); return {key,isMain:!z,level:[10,15,20][i%3],branch:key===hero?branch:mix(i,z,"b")%2,styleIndex,hpPct:1,col,row}; });
        const win=simulate(buildSetup(party,rooms[i],{lvl:[10,15,20][i%3]+30+mix(i,"u")%7}),{seed:i+1,lethal:true,headStart:{0:mix(i,0)%20,1:mix(i,1)%20}}).result==="victory"; wins[branch]+=win; won+=win; all++; } }
    const gap=Math.abs(wins[0]-wins[1])/N; if(gap>.13) wide.push(`${hero} ${Math.round(gap*100)}`); }
  assert(won/all>.35 && won/all<.92,`the fights are neither hopeless nor free: ${won/all}`); assert.deepEqual(wide,[]);
});
