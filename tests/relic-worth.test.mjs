import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS, RELICS } from "../proto/data.js";
import { buildSetup, simulate } from "../proto/sim.js";
// Nobody should open a chest and find a relic that does nothing. Hard fights, mixed parties, by day.
test("every relic wins a party clearly more fights",()=>{
  const heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman"), fights=[[["editor","columnist","knight"],11,9],[["librarian","skeleton","memo"],8,7],[["troll","netter","slinger"],3,2],[["toad","netter","brute"],5,3],[["gargoyle","memo","bat"],8,6]];
  const cases=Array.from({length:50},(_,q)=>{ const [foes,lvl,level]=fights[q%5]; return {foes,lvl,party:[0,1,2].map(i=>({key:heroes[(q*7+i*17)%50],isMain:!i,level,styleIndex:0,hpPct:.8,col:[1,0,2][i],row:i}))}; });
  const wins=relics=>cases.reduce((n,c)=>{ for(let i=0;i<8;i++) n+=simulate(buildSetup(c.party,c.foes,{lvl:c.lvl,relics}),{seed:i*37+1,lethal:true,relics}).result==="victory"; return n; },0)/(cases.length*8)*100;
  const none=wins([]), weak=Object.keys(RELICS).map(k=>[k,Math.round(wins([k])-none)]).filter(([,gain])=>gain<4);
  assert.deepEqual(weak,[],`without a relic: ${none.toFixed(0)}%`);
});
