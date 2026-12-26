import test from "node:test";
import assert from "node:assert/strict";
import { CLASSES, CHARACTERS } from "../proto/data.js";
import { CAMPFIRE } from "../proto/content/story/fire.js";
import { FIRE, fireIdeas, byTheFire } from "../proto/engine/fire.js";

const of=cls=>Object.keys(CHARACTERS).find(k=>CHARACTERS[k].cls===cls);
const fresh=(classes,over={})=>{ const [main,...party]=classes.map(of); return {bonds:{},J:{main,party,xp:{},hp:Object.fromEntries([main,...party].map(k=>[k,.2])),watch:0,delve:{seen:["1-0"],map:{nodes:[{id:"1-0",kind:"fight"},{id:"5-0",kind:"event"}]}},...over}}; };
test("every trade has something to do at the fire",()=>{
  assert.deepEqual(Object.keys(FIRE).sort(),Object.keys(CLASSES).sort()); assert.deepEqual(Object.keys(CAMPFIRE).sort(),Object.keys(CLASSES).sort());
});
test("only trades in the party, once each, and only when it helps",()=>{
  assert.deepEqual(fireIdeas(fresh(["Brandisher","Poker"]).J).map(x=>x.trade),["Brandisher","Poker"]);
  const s=fresh(["Poker","Muddler"],{charge:25}); s.J.delve.seen.push("5-0"); assert.deepEqual(fireIdeas(s.J),[]);
  assert.deepEqual(fireIdeas(fresh(["Brandisher"]).J),[]); assert.equal(byTheFire(fresh(["Flailer"]),"Poker",10),null);
});
test("each does what its card says",()=>{
  let s=fresh(["Brandisher","Flailer"]), [a,b]=[s.J.main,s.J.party[0]]; assert(byTheFire(s,"Brandisher",10).time); assert.equal(s.J.hp[a],.2); assert.equal(s.J.hp[b],.95);
  s=fresh(["Brandisher","Flailer"]); byTheFire(s,"Flailer",10); assert.deepEqual(s.J.xp,{[b]:30});
  s=fresh(["Muddler"]); byTheFire(s,"Muddler",10); assert.equal(s.J.charge,25);
  s=fresh(["Skulker"]); assert.equal(byTheFire(s,"Skulker",10).time,false); assert(Math.abs(s.J.hp[s.J.main]-.55)<1e-9);
  s=fresh(["Plinker"]); byTheFire(s,"Plinker",10); assert.equal(s.J.delve.sight,2);
  s=fresh(["Galloper","Poker"]); byTheFire(s,"Galloper",10); assert.deepEqual(Object.values(s.bonds).map(x=>x.wins),[1]);
});
