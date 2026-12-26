import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS, CLASSES } from "../proto/data.js";
import { GRUDGES } from "../proto/content/story/amends.js";
import { SPOTS, spotOf, sulking, makeAmends } from "../proto/engine/amends.js";

const fresh=(over={})=>({unlocked:["finn","page","hilda","nell"],wary:["nell"],bonds:{},J:{main:"finn",party:["page"],bench:[],hp:{},xp:{finn:0},watch:0,loc:"town",...over}});
test("every hero has a place to wait and something to say",()=>{
  for(const k of Object.keys(CHARACTERS)) { assert(SPOTS.includes(spotOf(k))); assert(GRUDGES[CHARACTERS[k].cls],k); }
  assert.deepEqual(Object.keys(GRUDGES).sort(),Object.keys(CLASSES).sort());
});
test("saying sorry is free when it works, and a watch when it does not",()=>{
  let s=fresh(), r=makeAmends(s,"nell","sorry",6,"finn"); assert(r.check.ok); assert.equal(s.J.watch,0); assert.deepEqual(s.wary,[]); assert.deepEqual(s.J.party,["page","nell"]);
  s=fresh({party:["page","hilda"]}); r=makeAmends(s,"nell","sorry",1,"finn"); assert(!r.check.ok); assert.equal(s.J.watch,1); assert.deepEqual(s.wary,[]); assert.deepEqual(s.J.bench,["nell"]);
});
test("dinner always works, takes a watch and brings two heroes closer",()=>{
  const s=fresh(); assert(makeAmends(s,"nell","dinner")); assert.equal(s.J.watch,1); assert.equal(s.bonds["finn+nell"].wins,1);
  assert.equal(makeAmends(s,"nell","dinner"),null); assert.equal(s.J.watch,1);
});
test("nobody waits on the road, after the end or in a daily",()=>{
  assert.deepEqual(sulking(fresh()),["nell"]);
  for(const over of [{loc:"delve"},{over:{win:true}},{daily:"2026-12-26"},{main:"nell"}]) assert.deepEqual(sulking(fresh(over)),[]);
  assert.equal(makeAmends(fresh(),"nell","sorry",6,"hilda"),null);
});
