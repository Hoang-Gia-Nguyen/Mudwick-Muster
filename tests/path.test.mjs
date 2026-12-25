// Expedition maps: every road leads to the end, choices are real, and stories cannot be missed.
import test from "node:test";
import assert from "node:assert/strict";
import {genMap,poolOf,enter,step,nexts,nodeOf,ahead,look,known,sightRadius,COLS,SPOILS} from "../proto/path.js";
import {REGIONS,mixed} from "../proto/engine/regions.js";
import {TRAITS} from "../proto/content/traits.js";
import {FOES} from "../proto/data.js";
import {trace,progress,chronicles} from "../proto/engine/chronicle.js";
import {WAYSIDE} from "../proto/content/story/encounters.js";

const maps=function*(n=60){ for(const [id,r] of Object.entries(REGIONS)) for(let floor=1;floor<=r.floors;floor++) for(let seed=1;seed<=(r.art?8:n);seed++) {
  const last=floor===r.floors; yield {id,r,floor,last,map:genMap(seed*7919,floor,{pool:poolOf(r,floor),rows:r.floors===1?5:6,boss:last?r.guardian??"troll":null,guards:r.guards??["netter","slinger"],gentle:id==="marsh"&&floor===1,captive:id==="marsh"&&floor===1})}; } };
const parents=(map,n)=>map.nodes.filter(p=>p.next.includes(n.id));

test("Every stop can be reached, leads to the end, and paths never cross",()=>{
  for(const {map,last,r} of maps()) {
    const d=enter({},map), all=ahead(d);
    assert.equal(all.length,map.nodes.length); assert.equal(new Set(map.nodes.map(n=>n.id)).size,map.nodes.length);
    for(const n of map.nodes) {
      assert.ok(n.kind); if(n.id!=="end") assert.ok(n.next.length); if(n.row>0&&n.id!=="end"&&!n.id.endsWith("camp")) assert.ok(n.col>=0&&n.col<COLS);
      for(const id of n.next) { const to=nodeOf(d,id); assert.equal(to.row,n.row+1); if(n.row&&to.id!=="end"&&!to.id.endsWith("camp")) { assert.ok(Math.abs(to.col-n.col)<=1); const twin=nodeOf(d,n.row+"-"+to.col); assert.ok(to.col===n.col||!twin?.next.includes(to.row+"-"+n.col),"crossing"); } }
      for(const k of n.foes??[]) assert.ok(FOES[k],k);
    }
    assert.equal(!!nodeOf(d,"end").foes,last); if(last) assert.equal(nodeOf(d,"end").foes[0],r.guardian??"troll");
  }
});
test("There is always a choice, elites are optional and there is a rest before the guardian",()=>{
  let forks=0,count=0,pairs=0,dull=0;
  for(const {map,last} of maps()) {
    count++; assert.ok(map.nodes[0].next.length>=2);
    forks+=map.nodes.filter(n=>n.row>0&&n.next.length>1).length;
    for(const kind of ["fight","event","rest"]) assert.ok(map.nodes.some(n=>n.kind===kind),kind);
    for(const n of map.nodes) {
      if(n.kind==="elite") { assert.ok(n.row>2); for(const p of parents(map,n)) assert.ok(p.next.some(id=>map.nodes.find(m=>m.id===id).kind!=="elite")); }
      if(last&&n.row===map.rows) assert.equal(n.kind,"rest");
      if(n.row===1) assert.equal(n.kind,"fight");
      const fights=n.next.map(id=>map.nodes.find(m=>m.id===id)).filter(m=>m.kind==="fight"); for(const f of fights) assert.ok(SPOILS.includes(f.spoils));
      if(fights.length>1) { pairs++; if(new Set(fights.map(f=>f.spoils)).size===1) dull++; }
    }
  }
  assert.ok(dull/pairs<.03,`${dull} of ${pairs} fights side by side pay the same`);
  assert.ok(forks/count>3,`${forks/count} forks a floor`);
});
test("Walking goes forward only, one resolved stop at a time, and sight shows what is ahead",()=>{
  const d=enter({},genMap(5,1,{pool:["bat","memo","skeleton"],rows:6}));
  look(d,1); assert.ok(d.map.nodes.filter(n=>n.row===1).every(n=>known(d,n))); assert.ok(!d.map.nodes.filter(n=>n.row===3).some(n=>known(d,n)));
  assert.equal(step(d,"end"),null); const [a]=nexts(d); assert.equal(step(d,a.id).id,a.id);
  assert.deepEqual(nexts(d),[]); assert.equal(step(d,a.next[0]),null); d.open=false; assert.ok(step(d,a.next[0]));
  assert.equal(sightRadius(true,false),1); assert.equal(sightRadius(false,true),4);
  assert.deepEqual(genMap(9,2,{pool:["bat","memo"]}),genMap(9,2,{pool:["bat","memo"]}));
});
test("Whatever roads the party takes, the leader finds the clue before the end",()=>{
  for(const main of Object.keys(chronicles).slice(0,20)) for(let seed=1;seed<12;seed++) for(const way of [0,1]) {
    const j={main,loc:"delve",personal:{stage:1},delve:enter({floor:1},genMap(seed,1,{pool:["bat","memo"],rows:6}))}, s={J:j};
    while(nexts(j.delve).length) { const n=nexts(j.delve); if(j.personal.stage===1) { const t=trace(j); assert.ok(t.id&&t.site); } step(j.delve,n.at(way?-1:0).id); progress(s,"find"); j.delve.open=false; }
    assert.equal(j.personal.stage,2,main);
  }
});
test("Wayside stories are whole in both languages",()=>{
  assert.equal(new Set(WAYSIDE.map(t=>t.id)).size,WAYSIDE.length);
  for(const t of WAYSIDE) { for(const x of [t.title,t.text,...Object.values(t.voices)]) assert.ok(x.length===2&&x.every(Boolean)); assert.ok(t.options.length>=2);
    for(const o of t.options) for(const res of o.need?[o.win,o.lose]:[o.out]) assert.ok(res.text.length===2&&res.text.every(Boolean)); }
});

test("Relics are rare: about one stop in five or fewer can hold one",()=>{
  let stops=0,relics=0;
  for(const {map} of maps()) for(const n of map.nodes) if(n.row&&n.kind!=="end") { stops++; relics+=["elite","chest","vault","trader"].includes(n.kind); }
  assert.ok(relics/stops<.24,`${relics} of ${stops}`); assert.ok(relics/stops>.08);
});
test("An even match mixes in creatures from elsewhere and gives each tough foe a trait; ordinary maps have neither",()=>{
  const marsh=poolOf(REGIONS.marsh,1), roll=i=>i*31+7, pool=mixed(marsh,roll);
  assert.equal(new Set(pool).size,pool.length); assert.ok(pool.every(k=>FOES[k] && !FOES[k].boss));
  assert.ok(pool.filter(k=>!marsh.includes(k)).length>=3 && pool.some(k=>marsh.includes(k)));
  assert.deepEqual(mixed(marsh,roll),pool);
  for(let seed=1;seed<40;seed++) {
    const wild=genMap(seed*7919,2,{pool,rows:6,wild:true}), tough=wild.nodes.filter(n=>n.kind==="elite");
    assert.ok(tough.length && tough.every(n=>TRAITS[n.trait])); assert.equal(new Set(tough.map(n=>n.trait)).size,Math.min(6,tough.length));
    assert.ok(genMap(seed*7919,2,{pool,rows:6}).nodes.every(n=>!n.trait));
  }
});
