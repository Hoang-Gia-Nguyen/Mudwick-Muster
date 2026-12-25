// Every ordinary foe's skill has a picture of its own, and every picture can be drawn.
import test from "node:test";
import assert from "node:assert/strict";
import {TRICKS} from "../proto/content/tricks.js";
import {LOOKS,PROPS,FLIGHTS,HITS,readLook,drawTrick,lookTiles,GIFTS} from "../proto/foefx.js";

const pen=()=>{ const calls=[]; let depth=0; const g={addColorStop(){}};
  const c=new Proxy({},{get:(_,k)=>k==="calls"?calls:k==="depth"?depth:(...a)=>{ if(k==="save")depth++; if(k==="restore")depth--; calls.push([k,...a]); return g; },set:(_,k,v)=>{ calls.push([k,v]); return true; }}); return c; };
test("Every foe skill has its own look, made of known parts",()=>{
  assert.deepEqual(Object.keys(LOOKS).sort(),Object.keys(TRICKS).sort());
  for(const id of Object.keys(LOOKS)) assert.ok(readLook(id),`${id}: ${LOOKS[id]}`);
  assert.equal(new Set(Object.values(LOOKS).map(l=>l.split(" ").slice(1,3).join())).size,Object.keys(LOOKS).length,"no two share a prop and a hit");
  for(const [part,all] of [[0,FLIGHTS],[1,PROPS],[2,HITS]]) for(const name of Object.keys(all)) assert.ok(Object.values(LOOKS).some(l=>l.split(" ")[part]===name),name+" is never used");
});
test("Looks draw at every moment, near, far and on the caster itself, with sound numbers",()=>{
  for(const id of Object.keys(LOOKS)) for(const from of [[700,300],[300,300],[310,200]]) for(let age=0;age<=1.0001;age+=.04) {
    const c=pen(); drawTrick(c,{x:300,y:300,from},Math.min(1,age),readLook(id));
    assert.equal(c.depth,0,id);
    for(const [k,...a] of c.calls) for(const n of a) if(typeof n==="number") assert.ok(Number.isFinite(n),`${id} ${k} at ${age}`);
    for(const [k,...a] of c.calls) { if(k==="arc") assert.ok(a[2]>=0,`${id} radius`); if(k==="ellipse") assert.ok(a[2]>=0&&a[3]>=0,`${id} radius at ${age}`); if(k==="globalAlpha") assert.ok(a[0]>=0&&a[0]<=1,`${id} alpha ${a[0]} at ${age}`); }
  }
});
test("A skill that strikes is drawn on whoever it struck, not on the foe's own tile",()=>{
  const dash=readLook("boneDog"), song=readLook("bellFrog"), cast=(...hits)=>[{from:[5,1],to:hits.map(h=>h[0]),sides:hits.map(h=>h[1])}];
  assert.deepEqual(lookTiles(cast([[2,0],0],[[3,0],1]),dash).map(t=>t.to),[[2,0]]);
  assert.deepEqual(lookTiles(cast([[2,0],0],[[2,0],0]),dash).length,1);
  assert.deepEqual(lookTiles(cast([[3,0],1]),dash),[]);
  assert.equal(lookTiles(cast([[3,0],1],[[4,0],1]),song).length,2);
});
test("Shields and gifts belong to skills that help foes; things that fly belong to skills that strike",()=>{
  const own=["self","others","team","weak","slowest","striker"];
  for(const [id,t] of Object.entries(TRICKS)) {
    const look=readLook(id), who=t.rules.a.map(r=>r.who);
    if(GIFTS.includes(look.hit)) assert.ok(who.some(w=>own.includes(w)),id+" helps nobody");
    if(look.flight!=="none") assert.ok(who.some(w=>!own.includes(w)),id+" strikes nobody");
  }
  assert.deepEqual(lookTiles([{from:[5,1],to:[[5,1],[4,1]],sides:[1,0]}],readLook("gargoyle")).map(t=>t.to),[[5,1]]);
});
