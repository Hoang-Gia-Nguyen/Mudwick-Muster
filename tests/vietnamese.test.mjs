import test from "node:test";
import assert from "node:assert/strict";
import {CHARACTERS,FOES,STORIES,UNLOCK_HINT,KEYWORDS} from "../proto/data.js";
import {WORDS,translateLog} from "../proto/content/vi/words.js";
import {localize} from "../proto/locale.js";
import {buildSetup,simulate} from "../proto/sim.js";

const snapshot=()=>JSON.stringify([CHARACTERS,FOES,UNLOCK_HINT]);

test("Switching to Vietnamese and back leaves the English names untouched",()=>{
  const before=snapshot();
  localize("vi"); assert.notEqual(snapshot(),before);
  localize("vi"); localize("en"); assert.equal(snapshot(),before);
});
test("Every move, style and hint has a Vietnamese name",()=>{
  const named=()=>[
    ...Object.entries(CHARACTERS).flatMap(([id,c])=>[c.attack,c.skill,c.ult,...c.styles].filter(Boolean).map((m,i)=>[`${id}/${i}`,m.name])),
    ...Object.entries(FOES).flatMap(([id,f])=>[f,f.attack,f.ult].filter(Boolean).map((m,i)=>[`${id}/${i}`,m.name])),
    ...Object.entries(UNLOCK_HINT)];
  localize("en"); const en=named(); localize("vi"); const vi=named(); localize("en");
  assert.deepEqual(en.filter(([,name],i)=>name===vi[i][1]),[]);
});
test("Names do not change how a battle goes",()=>{
  const run=()=>{const r=simulate(buildSetup([{key:"reginald",isMain:true},{key:"nell"},{key:"griselda"}],["troll","clerk"],{relics:["pen","echo"]}),{seed:4});
    return [r.result,r.ticks,r.units.map(u=>[u.hp,u.dealt])];};
  localize("en"); const en=run(); localize("vi"); const vi=run(); localize("en");
  assert.deepEqual(vi,en);
});
test("Keyword help has a Vietnamese title, group and no leftover English",()=>{
  for(const [name,k] of Object.entries(KEYWORDS)) {
    assert.ok(WORDS[name] && WORDS[k.g],name);
    const plain=k.vi.replace(/\[\[[^\]]+\]\]/g,"");
    assert.doesNotMatch(plain,/\b(watch|cooldown|main|candidate|touch|reissue|wary|stun|poker|muddler|skulker|flailer|power|gauge)\b/i,name);
    for(const [,link] of k.vi.matchAll(/\[\[([^\]]+)\]\]/g)) assert.ok(KEYWORDS[link],link);
  }
});
test("Every line of the battle log is translated",()=>{
  localize("vi");
  const left=new Set(), foes=Object.keys(FOES), heroes=Object.keys(CHARACTERS);
  for(let seed=0;seed<90;seed++) {
    const pick=(list,n)=>list[(seed*7+n*13)%list.length];
    const r=simulate(buildSetup([0,1,2].map(n=>({key:pick(heroes,n),isMain:!n,styleIndex:seed%2,level:5})),[0,1,2].map(n=>pick(foes,n)),{lvl:4,relics:["ticket","candle","bell"]}),{seed,lethal:seed%3>0,night:seed%2===1,habits:["cover","relay","side","avenge"].map(habit=>({between:[pick(heroes,0),pick(heroes,1)],habit,close:true}))});
    for(const line of r.frames.flatMap(f=>f.log)) if(translateLog(line)===line) left.add(line);
  }
  localize("en");
  assert.deepEqual([...left],[]);
});
