import test from "node:test";
import assert from "node:assert/strict";
import {ledger,progress,suggest} from "../proto/engine/ledger.js";
import {ERRANDS} from "../proto/content/story/errands.js";
import {ORDER} from "../proto/engine/areas.js";
import {load} from "../proto/engine/save.js";

const fresh=()=>load({getItem:()=>null});
const row=(s,id)=>ledger(s).find(r=>r.id===id);

test("a new save starts at zero with the main story first", () => {
  const rows=ledger(fresh()); assert.equal(progress(rows),0); assert.equal(suggest(rows).id,"saga");
  for(const r of rows) assert.ok(r.done===0 && r.all>0,r.id);
});

test("after the main story it points at friends, then at what is ready, then at what is closest", () => {
  const s=fresh(); s.saga.at=3; assert.equal(suggest(ledger(s)).id,"lands"); for(const id of ORDER) s.stages[id]=[1];
  assert.equal(suggest(ledger(s)).id,"leaders");
  s.readEndings=Object.fromEntries(s.unlocked.map(k=>[k,1])); s.petition="nell"; s.petitions={nell:{picks:[]}}; assert.equal(suggest(ledger(s)).id,"guild");
  s.cup=3; s.J.xp.reginald=300; assert.equal(suggest(ledger(s)).id,"cup");
  s.J.done.brawl=true; assert.notEqual(suggest(ledger(s)).id,"cup");
  s.bonds["hilda+reginald"]={wins:2,habit:null}; assert.equal(suggest(ledger(s)).id,"bonds");
});

test("the areas: the road ahead first, then the gentlest harder stage", () => {
  const s=fresh(); assert.deepEqual(row(s,"lands").land,{id:"reeds",tier:0,level:1}); assert.equal(row(s,"lands").all,20);
  for(const id of ORDER) s.stages[id]=[3]; assert.equal(row(s,"lands").done,5);
  assert.deepEqual(row(s,"lands").land,{id:"reeds",tier:1,level:14}); assert.equal(row(s,"lands").ready,false);
  for(const id of ORDER) s.stages[id]=[1,1,1,1]; assert.equal(row(s,"lands").done,20); assert.equal(row(s,"lands").land,null);
});

test("counts follow the save and stop at the total", () => {
  const s=fresh(); for(const id of Object.keys(ERRANDS[0].sites)) s.stages[id]=[1];
  assert.equal(row(s,"errands").done,6); assert.notEqual(row(s,"errands").errand,ERRANDS[0].id);
  s.cup=99; assert.equal(row(s,"cup").done,10); s.saga.at=3; assert.equal(row(s,"saga").done,3);
  s.beasts={reedSnail:2}; assert.equal(row(s,"beasts").done,1);
  assert.ok(progress(ledger(s))>0 && progress(ledger(s))<100);
});
