// Every hero fights in their own way: no shared skill, ultimate or fight style.
import test from "node:test";
import assert from "node:assert/strict";
import {CHARACTERS,STORIES} from "../proto/data.js";
import {ARTS} from "../proto/content/arts.js";
import {WORDS} from "../proto/content/vi/words.js";
import {buildSetup,simulate} from "../proto/sim.js";

const heroes=Object.entries(CHARACTERS).filter(([id])=>id!=="journeyman");
const unique=(list,what)=>{ const seen=new Map(); for(const [id,v] of list) { assert.ok(!seen.has(v),`${what}: ${id} and ${seen.get(v)} share ${v}`); seen.set(v,id); } };
// Numbers are ignored: 110% and 120% of the same thing is still the same thing.
const shape=rules=>rules.map(r=>r.who+(r.reach?"@":"")+":"+r.actions.map(a=>a.name).join("+")).join(";");

test("Every guild hero has a set of moves, and nobody else has it", () => {
  assert.deepEqual(Object.keys(ARTS).sort(),Object.keys(STORIES).sort());
  {
    unique(heroes.map(([id,c])=>[id,c.skill.name]),"skill name"); unique(heroes.map(([id,c])=>[id,c.ult.name]),"ultimate name");
    unique(heroes.map(([id,c])=>[id,c.skill.id]),"skill"); unique(heroes.map(([id,c])=>[id,c.ult.id]),"ultimate");
    unique(heroes.flatMap(([id,c])=>c.styles.map(s=>[id+"/"+s.name,s.name])),"style name");
    unique(Object.entries(ARTS).flatMap(([id,a])=>["a","b"].map(v=>[id+"/"+v,shape(a.skill.rules[v])])),"skill rules");
    unique(Object.entries(ARTS).map(([id,a])=>[id,shape(a.ult.rules)]),"ultimate rules");
    unique(heroes.flatMap(([id,c])=>c.styles.map(s=>[id+"/"+s.name,[s.move,s.home,s.prio].join("|")])),"style plan");
  }
});
test("Moves are described in full in both languages", () => {
  for(const [id,a] of Object.entries(ARTS)) {
    for(const line of [a.skill.text.a,a.skill.text.b,a.ult.text]) assert.doesNotMatch(line,/[#|]|undefined|NaN/,id);
    for(const line of [...a.skill.vi,a.ult.vi]) { assert.doesNotMatch(line,/[#|]|undefined|NaN|\b(foe|hero|takes)\b/,id); assert.match(line,/[à-ỹ]/i,id); }
    assert.ok(a.skill.viName && a.ult.viName && a.styles.every(s=>s.viName && WORDS[s.note] && s.prio.every(k=>WORDS[k])),id);
  }
});
test("Both skills and the ultimate come up in real battles and keep the numbers sane", () => {
  for(const id of Object.keys(ARTS)) for(const styleIndex of [0,1]) {
    let skill=0, ult=0;
    const home=CHARACTERS[id].styles[styleIndex].home.join(), spots=[{col:2,row:1},{col:0,row:0},{col:2,row:0},{col:0,row:2}].filter(x=>x.col+","+x.row!==home);
    for(let seed=1;seed<=8;seed++) for(const foes of [["troll","slinger","clerk"],["skeleton","memo","bat"]]) {
      const setup=buildSetup([{key:id,styleIndex,isMain:true,level:5},{key:"reginald",level:5,...spots[0]},{key:"griselda",level:5,...spots[1]}],foes,{lvl:7}), r=simulate(setup,{seed,night:seed%2===0});
      assert.deepEqual(r,simulate(setup,{seed,night:seed%2===0}));
      for(const f of r.frames) {
        if(f.actor==="p0") { skill+=f.kind==="skill"; ult+=f.kind==="ult"; }
        const live=f.units.filter(u=>u.alive), tiles=new Set(live.map(u=>u.col+","+u.row)); assert.equal(tiles.size,live.length,id+": two on one tile");
        for(const u of f.units) assert.ok(u.hp>=0 && u.hp<=u.maxHp && u.col>=0 && u.col<6 && u.row>=0 && u.row<3 && Number.isInteger(u.hp),id);
      }
    }
    assert.ok(skill>4 && ult>1,`${id}/${styleIndex}: ${skill} skills, ${ult} ultimates`);
  }
});

test("every ultimate has its own scene and symbol on the field", async () => {
  const {scenes,shapes,signatures}=await import("../proto/ultimate.js"), {drawUltimate}=await import("../proto/spectacle.js"), seen=new Map();
  globalThis.Path2D??=class {};
  const c=new Proxy({},{get:(o,k)=>k in o?o[k]:()=>({addColorStop(){}}),set:(o,k,v)=>{o[k]=v; return true;}}), at=(x,y)=>({x,y,s:1});
  for(const [key,[,symbol]] of Object.entries(signatures)) {
    assert.ok(scenes[key],key+" has no scene"); assert.ok(shapes[symbol],key+" has no symbol");
    const look=scenes[key]+" "+symbol; assert.ok(!seen.has(look),`${key} and ${seen.get(look)} look the same`); seen.set(look,key);
    for(let t=0;t<=1;t+=.05) drawUltimate(c,1000,520,{key,from:at(200,300),foes:[at(700,300),at(800,400)],allies:[at(200,400)],dir:1},t);
  }
});
test("an ultimate never misses, even at night", () => {
  let n=0;
  for(let seed=1;seed<60;seed++) for(const f of simulate(buildSetup([{key:"hilda",isMain:true,level:5},{key:"nell",level:5,col:0,row:0},{key:"reginald",level:5,col:2,row:0}],["troll","netter"],{lvl:6}),{seed,night:true}).frames)
    if(f.kind==="ult") { n++; assert.ok(!f.pops.some(p=>p.text==="Miss")); }
  assert.ok(n>20);
});
