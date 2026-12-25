// Every ordinary foe has one skill of its own, uses it, and the texts tell the player what it does to whom.
import test from "node:test";
import assert from "node:assert/strict";
import {FOES,CHARACTERS} from "../proto/data.js";
import {buildSetup,simulate} from "../proto/sim.js";
import {foeSkills} from "../proto/insight.js";
import {translateLog} from "../proto/content/vi/words.js";
import {localize} from "../proto/locale.js";

const plain=Object.entries(FOES).filter(([,f])=>!f.boss), heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman");
const fight=(id,i,o={})=>simulate(buildSetup([0,1,2].map(q=>({key:heroes[(i*3+q*17)%50],isMain:!q,level:4,col:[2,1,0][q],row:q})),[id,"netter","slinger"],{lvl:3}),{seed:i,...o});

test("108 ordinary foes, 108 different skills, bosses keep their own moves",()=>{
  assert.equal(plain.length,108);
  const shape=f=>f.skill.rules.a.map(r=>r.who+":"+r.actions.map(a=>a.name).join("+")).join(";");
  assert.equal(new Set(plain.map(([,f])=>shape(f))).size,108);
  assert.equal(new Set(plain.map(([,f])=>f.skill.name)).size,108); assert.equal(new Set(plain.map(([,f])=>f.skill.viName)).size,108);
  for(const [id,f] of Object.entries(FOES)) if(f.boss) assert.equal(f.skill,null,id);
  for(const [id,f] of plain) assert.ok(!f.skill.rules.a.some(r=>r.actions.some(a=>a.name==="stun")),id+" may not take a hero's action away");
});
test("The texts are written from the player's side",()=>{
  for(const [id,{skill}] of plain) {
    assert.doesNotMatch(skill.text.a,/this hero|undefined|#|\||\bally|allies|trades/,id); assert.doesNotMatch(skill.vi[0],/nhân vật này|địch|đồng|undefined|#|kẻ|[a-z]\|/,id);
    assert.match(skill.vi[0],/[à-ỹđ]/i,id);
    for(const r of skill.rules.a) for(const a of r.actions) if(a.n) for(const text of [skill.text.a,skill.vi[0]]) assert.ok(text.includes(a.n+"%"),id+text);
  }
});
test("Each skill comes up in real fights, never twice within its cooldown, and Silence stops it",()=>{
  for(const [id,f] of plain) {
    let used=0;
    for(let i=0;i<30;i++) {
      const {frames}=fight(id,i); let last=-99, turn=0;
      for(const x of frames) {
        const live=x.units.filter(u=>u.alive); assert.equal(new Set(live.map(u=>u.col+","+u.row)).size,live.length,id);
        if(x.actor!=="e0") continue; turn++;
        if(x.kind==="skill") { used++; assert.ok(turn>=f.skill.open,id); if(!f.skill.rules.a.some(r=>r.actions.some(a=>a.name==="rewind"))) assert.ok(turn-last>=f.skill.cd,`${id} ${turn-last}`); last=turn; }
      }
    }
    assert.ok(used>2,`${id} used its skill ${used} times`);
  }
  const setup=buildSetup([{key:"nell",isMain:true,level:9}],["quillHedgehog"]);
  setup.units[1].st={silence:{dur:99,n:1}};
  assert.ok(!simulate(setup,{seed:1}).frames.some(x=>x.actor==="e0" && x.kind==="skill"));
});
test("The setup screen lists each kind once and the battle log is translated",()=>{
  localize("vi");
  const list=foeSkills(buildSetup([{key:"nell",isMain:true}],["netter","netter","troll"]).units,(en,vi)=>vi,x=>x,()=>"");
  assert.equal(list.match(/<p>/g).length,1); assert.ok(list.includes("Lưới Cỡ Gia Đình"));
  for(const [id,f] of plain) { assert.equal(f.skill.name,f.skill.viName); for(let i=0;i<3;i++) for(const line of fight(id,i).frames.flatMap(x=>x.log)) assert.notEqual(translateLog(line),line,line); }
  localize("en");
});
