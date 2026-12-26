import test from "node:test"; import assert from "node:assert/strict"; import { upcoming } from "../proto/engine/turns.js"; import { buildSetup, simulate } from "../proto/sim.js";
test("who is shown as next nearly always is",()=>{ let right=0,seen=0;
  for(const [t,f] of [[["reginald","griselda","hilda"],["brute","netter","slinger"]],[["chester","wing","nell"],["troll","toad","clerk"]],[["finn","forge","orrin"],["memo","bat","gargoyle"]]]) for(let seed=1;seed<9;seed++) {
    const fr=simulate(buildSetup(t.map(key=>({key,level:6})),f,{lvl:5}),{seed,lethal:true}).frames, acts=fr.filter(x=>["attack","skill","ult","move","wait","skip"].includes(x.kind));
    acts.slice(0,-1).forEach((x,i)=>{ seen++; right+=upcoming(x.units,1)[0]===acts[i+1].actor; }); }
  assert.ok(seen>200 && right/seen>.9,`${right}/${seen}`); });
test("the fallen are never next, and the list is as long as asked",()=>{ const u=(id,charge,speed,alive=true,st=[])=>({id,charge,speed,alive,st});
  assert.deepEqual(upcoming([u("p0",0,60),u("e0",90,60,false),u("p1",50,60)],3),["p1","p0","p1"].slice(0,3)); assert.equal(upcoming([u("p0",0,60)],6).length,6); assert.deepEqual(upcoming([]),[]);
  assert.equal(upcoming([u("p0",0,50),u("p1",0,50,true,[{k:"haste"}])],1)[0],"p1"); });
