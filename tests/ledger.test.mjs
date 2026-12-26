import test from "node:test";
import assert from "node:assert/strict";
import {ledger,progress,suggest} from "../proto/engine/ledger.js";
import {ERRANDS} from "../proto/content/story/errands.js";
import {load} from "../proto/engine/save.js";

const fresh=()=>{ const s=load({getItem:()=>null}); s.J={main:"reginald",party:["griselda","hilda"],bench:[],relics:[],xp:{},hp:{},done:{},watch:0,seed:1}; return s; };
const row=(s,id)=>ledger(s).find(r=>r.id===id);

test("a new save starts at zero with the main story first", () => {
  const rows=ledger(fresh()); assert.equal(progress(rows),0); assert.equal(suggest(rows).id,"saga");
  for(const r of rows) assert.ok(r.done===0 && r.all>0,r.id);
});

test("after the main story it points at friends, then at what is ready, then at what is closest", () => {
  const s=fresh(); s.saga.at=3; assert.equal(suggest(ledger(s)).id,"leaders");
  s.readEndings={reginald:1}; s.petition="nell"; s.petitions={nell:{picks:[]}}; assert.equal(suggest(ledger(s)).id,"guild");
  s.cup=3; s.J.xp.reginald=300; assert.equal(suggest(ledger(s)).id,"cup");
  s.J.done.brawl=true; assert.notEqual(suggest(ledger(s)).id,"cup");
  s.bonds["griselda+reginald"]={wins:2,habit:null}; assert.equal(suggest(ledger(s)).id,"bonds");
});

test("the big places: the reunion when ready, otherwise the gentlest harder trip", () => {
  const s=fresh(); s.saga.at=3; for(const route of ["bridge","regret","press"]) s.history.push({win:true,route});
  assert.deepEqual([row(s,"lands").done,row(s,"lands").all,row(s,"lands").ready],[3,16,false]);
  s.J.xp.reginald=1200; assert.deepEqual(row(s,"lands").land,{id:"marsh",tier:1,level:3}); assert.equal(suggest(ledger(s)).id,"lands");
  s.seals={marsh:3}; assert.deepEqual(row(s,"lands").land,{id:"regret",tier:1,level:6});
  s.J.xp.reginald=6950; assert.deepEqual(row(s,"lands").land,{id:"reunion",tier:0,level:15});
  s.seals={marsh:3,regret:3,press:3,reunion:3}; assert.equal(row(s,"lands").done,16); assert.equal(row(s,"lands").land,null);
});

test("counts follow the save and stop at the total", () => {
  const s=fresh(); for(const id of Object.keys(ERRANDS[0].sites)) s.history.push({win:true,route:id});
  assert.equal(row(s,"errands").done,6); assert.notEqual(row(s,"errands").errand,ERRANDS[0].id);
  s.cup=99; assert.equal(row(s,"cup").done,10); s.saga.at=3; assert.equal(row(s,"saga").done,3);
  s.beasts={reedSnail:2}; assert.equal(row(s,"beasts").done,1);
  assert.ok(progress(ledger(s))>0 && progress(ledger(s))<100);
});
