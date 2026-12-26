// Every boss has an ultimate and one turn at half HP, and nothing in it comes unannounced.
import test from "node:test";
import assert from "node:assert/strict";
import {FOES,CHARACTERS,KEYWORDS} from "../proto/data.js";
import {REGIONS} from "../proto/engine/regions.js";
import {buildSetup,simulate} from "../proto/sim.js";
import {bossCard} from "../proto/insight.js";
import {translateLog} from "../proto/content/vi/words.js";
import {localize} from "../proto/locale.js";

const bosses=Object.entries(FOES).filter(([,f])=>f.boss), heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman");
const rules=list=>list.map(r=>r.who+":"+r.actions.map(a=>a.name).join("+")).join(";");
const fights=(key,n=30)=>Array.from({length:n},(_,i)=>simulate(buildSetup([0,1,2].map(q=>({key:heroes[(i*3+q*17)%50],isMain:!q,level:6,col:[2,1,0][q],row:q})),[key,"netter","slinger"],{lvl:4}),{seed:i,lethal:true,night:i%2===0}));

test("Every boss has its own ultimate, turn and second attack, told in both languages",()=>{
  assert.equal(bosses.length,14);
  for(const g of Object.values(REGIONS)) if(g.guardian) assert.ok(FOES[g.guardian].turn,g.guardian);
  assert.equal(new Set(bosses.map(([,f])=>rules(f.turn.rules))).size,14);
  assert.equal(new Set(bosses.map(([,f])=>f.ult.name)).size,14);
  for(const [id,f] of bosses) {
    assert.notEqual(f.turn.attack.name,f.attack.name,id);
    for(const text of [f.ult.text,f.turn.text]) for(const [,link] of text.matchAll(/\[\[([^\]]+)\]\]/g)) assert.ok(KEYWORDS[link],id+link);
    for(const vi of [f.turn.vi,f.turn.viName,f.turn.quote[1],f.turn.attack.viName]) assert.match(vi,/[à-ỹđ]/i,id);
    assert.equal((f.turn.text.match(/\[\[/g)??[]).length,(f.turn.vi.match(/\[\[/g)??[]).length,id);
    // The percentages in the text are the ones in the rules.
    for(const move of [f.ult,f.turn]) if(move.rules) for(const r of move.rules) for(const a of r.actions) if(a.name==="cure") for(const t of [move.text,move.vi]) assert.ok(t.includes(a.n+"%"),id+" "+t);
  }
});
test("The turn comes once, right after the blow, and changes the attack for good",()=>{
  for(const [id,f] of bosses) {
    let turns=0, ults=0;
    for(const r of fights(id)) {
      const at=r.frames.flatMap((x,i)=>x.kind==="turn"?[i]:[]); assert.ok(at.length<=1,id);
      ults+=r.frames.filter(x=>x.kind==="ult"&&x.actor==="e0").length;
      const half=r.frames.findIndex(x=>{const u=x.units.find(u=>u.id==="e0"); return u.alive && u.hp<u.maxHp/2;});
      if(!at.length) { assert.ok(half<0 || ["mainDied","defeat"].includes(r.result),id); continue; }
      turns++;
      const frame=r.frames[at[0]], me=frame.units.find(u=>u.id==="e0");
      // A boss may also be healed back over half within that same blow.
      assert.ok(half>at[0] || at[0]>half && r.frames.slice(half+1,at[0]).every(x=>x.kind==="forte"),id); // only a specialty set off by the same blow may come between assert.equal(frame.turn.key,id); assert.ok(me.alive && me.turned);
      assert.ok(!me.st.some(s=>["stun","root","slow","weaken","mark","dazzle"].includes(s.k)),id);
      assert.ok(!frame.pops.some(p=>p.text==="Miss"));
      for(const [i,x] of r.frames.entries()) {
        if(x.actor==="e0" && x.kind==="attack") assert.equal(x.attack,i>at[0]?f.turn.attack.name:undefined,id);
        const live=x.units.filter(u=>u.alive); assert.equal(new Set(live.map(u=>u.col+","+u.row)).size,live.length,id);
      }
    }
    assert.ok(turns>15,`${id} turned ${turns} times`); assert.ok(ults>5,`${id} used ${ults} ultimates`);
  }
});
test("A leader felled by the turn ends the battle, and ordinary foes never turn",()=>{
  for(const [id] of bosses) for(const r of fights(id,60)) {
    const last=r.frames.at(-2); if(last.kind==="turn" && r.result==="mainDied") assert.ok(!last.units.find(u=>u.id==="p0").alive);
  }
  for(const r of fights("brute",10)) assert.ok(!r.frames.some(f=>f.kind==="turn"));
});
test("The setup screen says what the boss will do, and the log is translated",()=>{
  const plain=text=>text.replace(/\[\[|\]\]/g,"");
  localize("vi");
  for(const [id] of bosses) {
    const card=bossCard(buildSetup([{key:"nell",isMain:true}],[id]).units,(en,vi)=>vi,plain);
    assert.ok(card.includes(FOES[id].turn.name) && card.includes(FOES[id].ult.name),id); assert.doesNotMatch(card,/undefined|The |party/,id);
    for(const r of fights(id,6)) for(const line of r.frames.flatMap(f=>f.log)) assert.notEqual(translateLog(line),line);
  }
  localize("en");
  assert.equal(bossCard(buildSetup([{key:"nell",isMain:true}],["brute"]).units,en=>en,plain),"");
});
