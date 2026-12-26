// Every hero strikes in a way of their own, and every picture of it can be drawn.
import test from "node:test"; import assert from "node:assert/strict";
import { CHARACTERS, FOES } from "../proto/data.js"; import { BOSS_MOVES, MOVES } from "../proto/content/moves.js"; import { ACTS, arrive, reactionTo, reactsTo, TRAVELS } from "../proto/acts.js"; import { aimMove, HERO_FLIGHTS, HERO_HITS, HERO_PROPS, moveOf, readMove } from "../proto/movefx.js"; import { drawTrick } from "../proto/foefx.js"; import { BLOW_SOUNDS, FLIGHT_SOUNDS, VOICED } from "../proto/audio.js"; import { LOOKS } from "../proto/foefx.js"; import { TRICKS } from "../proto/content/tricks.js";
const pen=()=>{ const calls=[]; let depth=0; const g={addColorStop(){}};
  return new Proxy({},{get:(_,k)=>k==="calls"?calls:k==="depth"?depth:(...a)=>{ if(k==="save")depth++; if(k==="restore")depth--; calls.push([k,...a]); return g; },set:(_,k,v)=>{ calls.push([k,v]); return true; }}); };
const all=Object.entries({...MOVES,...BOSS_MOVES}).flatMap(([id,l])=>l.map((text,i)=>[id+i,text]));
test("every hero has an attack, a skill and a specialty to show, and no two moves look alike",()=>{
  assert.deepEqual(Object.keys(MOVES).sort(),Object.keys(CHARACTERS).sort());
  for(const [id,text] of all) assert.ok(readMove(text),`${id}: ${text}`);
  const looks=Object.values(MOVES).flat().map(t=>t.split(" ").slice(2,4).join()); assert.deepEqual(looks.filter((l,i)=>looks.indexOf(l)!==i),[],"same prop and blow twice");
  for(const [part,known] of [[0,ACTS],[1,HERO_FLIGHTS],[2,HERO_PROPS],[3,HERO_HITS]]) for(const name of Object.keys(known)) assert.ok(all.some(([,t])=>t.split(" ")[part]===name),name+" is never used");
});
test("every foe has a basic attack to show, and every skill a body for it",()=>{
  for(const [key,f] of Object.entries(FOES)) for(const turned of f.turn?[false,true]:[false]) assert.ok(ACTS[moveOf({key,side:1,attack:turned?f.turn.attack:f.attack},"attack",turned)?.act],key);
  for(const key of Object.keys(TRICKS)) assert.ok(ACTS[moveOf({key,side:1},"skill").act],key);
});
test("moves draw at every moment, near, far and on the fighter itself, with sound numbers",()=>{
  for(const [id,text] of all) for(const body of [false,true]) for(const from of [[700,300],[300,300],[90,200]]) for(let age=0;age<=1.0001;age+=.04) {
    const c=pen(); drawTrick(c,{x:300,y:300,from},Math.min(1,age),readMove(text),body); assert.equal(c.depth,0,id);
    for(const [k,...a] of c.calls) { for(const n of a) if(typeof n==="number") assert.ok(Number.isFinite(n),`${id} ${k} at ${age}`);
      if(k==="arc") assert.ok(a[2]>=0,`${id} radius at ${age}`); if(k==="ellipse") assert.ok(a[2]>=0&&a[3]>=0,`${id} radius at ${age}`); if(k==="globalAlpha") assert.ok(a[0]>=0&&a[0]<=1,`${id} alpha ${a[0]} at ${age}`); }
  }
});
test("a body starts and ends on its own tile, facing the right way, in order",()=>{
  for(const [name,act] of Object.entries(ACTS)) for(const p of [{dx:300,dy:-90,dir:1},{dx:-60,dy:80,dir:-1},{dx:0,dy:0,dir:1}]) { const f=act(p);
    assert.equal(f[0].offset,0); assert.equal(f.at(-1).offset,1); assert.equal(f.at(-1).translate,"0.0px 0.0px",name); assert.equal(f.at(-1).opacity,1); assert.ok(f.every((k,i)=>!i || k.offset>=f[i-1].offset),name); assert.ok(!JSON.stringify(f).includes("NaN"),name); }
});
test("a fighter whose blow takes it to another tile is there when it lands",()=>{
  for(const act of TRAVELS) { const f=arrive(act,{dx:310,dy:-80,dir:1}), i=f.findIndex(k=>k.offset===.56); assert.equal(f[i+1].offset,.56); assert.equal(f[i+1].translate,"0.0px 0.0px"); assert.equal(f.at(-1).translate,"0.0px 0.0px"); assert.ok(f.every((k,n)=>!n || k.offset>=f[n-1].offset),act); }
});
test("a blow is drawn on whoever it struck, a gift on friends",()=>{
  const fx=(...hits)=>[{from:[1,1],to:hits.map(h=>h[0]),sides:hits.map(h=>h[1])}], shield=readMove("stomp none shield dome blue"), cut=readMove("lunge none sword cut yellow");
  assert.deepEqual(aimMove(fx([[1,1],0],[[3,1],1]),cut,0).tiles.map(t=>t.to),[[3,1]]); assert.deepEqual(aimMove(fx([[1,1],0],[[3,1],1]),shield,0).tiles.map(t=>t.to),[[1,1]]);
  assert.equal(aimMove(fx([[3,1],1]),shield,0).look.hit,"burst"); assert.equal(aimMove(fx([[1,1],0]),cut,0).look.hit,"rise"); assert.equal(aimMove(fx([[1,1],0]),cut,1).tiles.length,1);
});
test("every way to land a blow has a sound, and a way to take it",()=>{
  const gifts=["dome","rise","orbit","glint"], texts=[...all.map(([,t])=>t.split(" ").slice(1)),...Object.values(LOOKS).map(t=>t.split(" "))];
  for(const [flight,,hit] of texts) { assert.ok(FLIGHT_SOUNDS[flight],flight); assert.ok(BLOW_SOUNDS[hit],hit); assert.ok(gifts.includes(hit)||reactsTo(hit),hit); }
  const used=new Set(texts.map(t=>t[1])); for(const prop of Object.keys(VOICED)) assert.ok(used.has(prop),prop+" is nobody's");
  for(const hit of [...Object.keys(BLOW_SOUNDS),undefined]) for(const dir of [-1,1]) { const f=reactionTo(hit,dir); assert.equal(f.at(-1).translate,"0px 0px"); assert.equal(f.at(-1).offset,1); assert.ok(f.every((k,i)=>!i||k.offset>f[i-1].offset)); }
});
