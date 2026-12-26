import test from "node:test";
import assert from "node:assert/strict";
import { CHARACTERS, TOWN } from "../proto/data.js";
import { SAGA } from "../proto/content/story/saga.js";
import { beginChronicle, chronicles, follow, progress, trace } from "../proto/engine/chronicle.js";
import { enter } from "../proto/path.js";
import { stageMap } from "../proto/engine/areas.js";
import { load,save } from "../proto/engine/save.js";

const ids=Object.keys(CHARACTERS);
const journey=main=>({main,follow:main,node:"tavern",loc:"town",watch:0,party:[],hp:{},xp:{},relics:[],stories:{}});

test("Every hero has a bilingual, personal motive, witness, secret, clue and two outcomes",()=>{
  assert.deepEqual(Object.keys(chronicles).sort(),[...ids].sort());
  for(const id of ids){
    const c=chronicles[id];
    assert(c.witness!==id && CHARACTERS[c.witness]);
    assert(TOWN[c.place]);
    assert(["key","chest","altar","heal"].includes(c.site));
    assert.equal(c.choices.length,2);
    for(const text of [c.bio,c.title,c.motive,c.question,c.secret,c.clue,...c.choices.flatMap(b=>[b.label,b.ending])]){
      assert.equal(text.length,2);
      assert(text.every(t=>t.trim().length>0));
    }
  }
  for(const lang of [0,1]){
    for(const field of ["title","motive","secret","question","clue"])
      assert.equal(new Set(ids.map(id=>chronicles[id][field][lang])).size,ids.length);
    assert.equal(new Set(ids.flatMap(id=>chronicles[id].choices.map(c=>c.ending[lang]))).size,ids.length*2);
  }
});

test("All paths gate discoveries, survive reloads and archive each branch once",()=>{
  for(const [i,main] of ids.entries()){
    let s=load({getItem:()=>JSON.stringify({unlocked:[main],history:[]})}),raw;
    const storage={getItem:()=>raw,setItem:(k,v)=>{raw=v}};
    for (const choice of [0,1]){
      s.J=journey(main);if(choice)assert(follow(s,main));else beginChronicle(s);
      assert.equal(s.J.personal.stage,0);
      assert(!progress(s,"talk","marsh"));
      assert(progress(s,"talk",chronicles[main].place));
      assert(!progress(s,"choose",choice));
      Object.assign(s.J,{loc:"delve",delve:enter({region:"mill",fallen:[]},stageMap(s,"mill",0,k=>i+k))});
      assert(!progress(s,"find"));
      s.J.delve.at=trace(s.J).id;s.J.delve.open=true;
      assert(progress(s,"find"));
      save(s,storage);s=load(storage);
      assert(progress(s,"choose",choice));
      assert(!progress(s,"choose",1-choice));
      assert(!progress(s,"cross"));
            Object.assign(s.J.delve,{at:"end",open:true});
      assert(!progress(s,"cross"));
      s.J.delve.open=false;
      assert(progress(s,"cross"));
      assert(!progress(s,"cross"));
      assert.deepEqual(s.J.stories,{});
      assert.equal(s.J.watch,0);
      assert.equal(s.readEndings[main],choice?3:1);
    }
  }
});

test("Incomplete stories are kept per hero, whoever is followed, and never move on once a stage is over",()=>{
  const s={J:journey("reginald")};beginChronicle(s);
  progress(s,"talk","brawl");
  s.J.over={win:false};assert(!progress(s,"find"));
  s.J.over=null; s.unlocked=["reginald","hilda"];
  assert(follow(s,"hilda"));assert.equal(s.J.personal.stage,0);assert(!follow(s,"nell"));
  assert(follow(s,"reginald"));assert.equal(s.J.personal.stage,1);
  s.J.delve={};assert(!follow(s,"hilda"));
});

test("a person waits in one place, whoever leads and whatever the main story asks", () => {
  const spots={};
  for(const c of SAGA) for(const m of [c.talk,c.errand]) if(m?.place && m.who) (spots[m.who]??=new Set()).add(m.place);
  for(const c of Object.values(chronicles)) (spots[c.witness]??=new Set()).add(c.place);
  for(const [who,at] of Object.entries(spots)) assert.equal(at.size,1,`${who}: ${[...at]}`);
});
