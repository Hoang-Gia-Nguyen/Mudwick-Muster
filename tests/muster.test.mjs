import {test} from "node:test";
import assert from "node:assert/strict";
import {genFloor, touching, exploredRoute} from "../proto/delve.js";
import {buildSetup,simulate} from "../proto/sim.js";

test("Both routes have reachable stairs, keys before locks and a boss guarding the exit",()=>{
  for(let seed=0;seed<250;seed++) for(const crypt of [true,false]){
    const f=genFloor(seed,2,{boss:true,crypt});
    const boss=f.monsters.find(m=>m.id==="boss");
    assert.equal(boss.type,crypt?"inspector":"troll");
    assert.deepEqual([boss.x,boss.y],f.exit);
    const queue=[f.entrance],seen=new Set();
    for(const [x,y] of queue){
      if(seen.has([x,y].toString()))continue;
      seen.add([x,y].toString());
      for(const n of [[x-1,y],[x+1,y],[x,y+1],[x,y-1]]){
        if(f.grid[n[1]][n[0]]==="."&&String(n)!==String(f.gate))queue.push(n);
      }
    }
    assert.ok(seen.has(String(f.key||f.exit)));
    const mimic=f.monsters.find(m=>m.hidden);
    assert.equal(touching({monsters:[mimic]},[mimic.x-1,mimic.y]),null);
  }
});
test("Relics improve the party, leave enemies alone and replay the same fight",()=>{
  const party=[{key:"hilda",isMain:true},{key:"chester"}], foes=["inspector","clerk"];
  const base=buildSetup(party,foes), boosted=buildSetup(party,foes,{relics:["fang","shell","boots"]});
  for(let i=0;i<2;i++)for(const stat of ["maxHp","speed","power"]) assert.ok(boosted.units[i][stat]>base.units[i][stat]);
  assert.deepEqual(base.units.slice(2),boosted.units.slice(2));
  const options={seed:49,lethal:true};
  assert.deepEqual(simulate(boosted,options),simulate(boosted,options));
});

function actions(key,start,end,patch={},blockers=[]) {
  const party=[{key,col:start[0],row:start[1],isMain:true},...blockers.map(([col,row])=>({key:"bardolph",col,row}))];
  const setup=buildSetup(party,["clerk"]);
  const caster=setup.units[0], foe=setup.units.at(-1);
  Object.assign(foe,{col:end[0],row:end[1]});
  for (const other of setup.units.slice(1)) other.charge=-500;
  Object.assign(caster,{charge:100},patch);
  const battle=simulate(setup,{seed:7});
  return battle.frames.filter(f=>f.actor===caster.id).map(f=>[f.kind,f.units[0].col,f.units[0].row]);
}

test("Hold uses its first action to reach skill range, then casts",()=>{
  assert.deepEqual(actions("chester",[0,1],[4,1]).slice(0,2),[["move",1,1],["skill",1,1]]);
  assert.deepEqual(actions("hilda",[0,1],[5,1]).slice(0,3),[["move",1,1],["move",2,1],["skill",2,1]]);
  assert.deepEqual(actions("chester",[0,1],[3,1])[0],["skill",0,1]);
});

test("Movement honours minimum range, row alignment, cooldowns and occupied tiles",()=>{
  assert.deepEqual(actions("wick",[0,1],[1,1]).slice(0,2),[["move",0,2],["skill",0,2]]);
  assert.deepEqual(actions("griselda",[0,0],[2,1],{scd:4,move:"hold"}).slice(0,2),[["move",0,1],["attack",0,1]]);
  assert.deepEqual(actions("chester",[0,0],[4,0],{},[[1,0]])[0],["move",0,1]);
  assert.deepEqual(actions("reginald",[0,0],[3,1],{gauge:100,ucd:0,scd:4}).slice(0,2),[["move",0,1],["ult",0,1]]);
});

test("Control effects and blocked paths still prevent movement",()=>{
  const effect=k=>({st:{[k]:{dur:2,n:1}}});
  assert.equal(actions("chester",[0,0],[5,0],effect("root"))[0][0],"wait");
  assert.equal(actions("chester",[0,0],[5,0],effect("stun"))[0][0],"skip");
  assert.equal(actions("chester",[0,0],[3,0],effect("silence"))[0][0],"move");
  assert.equal(actions("chester",[0,0],[4,0],{},[[1,0],[0,1]])[0][0],"wait");
  assert.equal(actions("wick",[0,0],[1,0],{},[[0,1]])[0][0],"attack");
});

test("Route previews cannot see through fog, walls or a locked gate",()=>{
  const d={pos:[0,0],rev:["0,0","1,0","2,0","0,1","1,1","2,1"],F:{grid:["...","..."],gate:[1,0]}};
  const before=structuredClone(d);
  assert.deepEqual(exploredRoute(d,2,0,true),[[1,0],[2,0]]);
  assert.deepEqual(exploredRoute(d,2,0,false),[[0,1],[1,1],[2,1],[2,0]]);
  assert.deepEqual(d,before);
  d.rev.pop();
  assert.deepEqual(exploredRoute(d,2,0,false),[]);
  d.F.grid[0]=".#.";
  assert.deepEqual(exploredRoute(d,2,0,true),[]);
});
