import test from "node:test";
import assert from "node:assert/strict";
import {load} from "../proto/engine/save.js";
import {pack,unpack,replaceSave,bringBack,summary,KEPT} from "../proto/engine/transfer.js";
import {enter} from "../proto/path.js";
import {stageMap} from "../proto/engine/areas.js";

const store=(o={})=>({o,getItem:k=>o[k]??null,setItem(k,v){o[k]=String(v)},removeItem(k){delete o[k]}});
const played=()=>{
  const s=load(store()); s.seed=5;
  s.relics=["pen"]; s.stages={reeds:[3],lotus:[2]}; s.offers=[{area:"marsh",tier:0,keys:["nell","finn","paws"]}];
  Object.assign(s.J,{seed:71,watch:3,main:"reginald",party:["griselda","hilda"],relics:["pen"],xp:{reginald:140},hp:{reginald:.4},loc:"delve",
    delve:enter({region:"mill",tier:0,level:3,might:-3,fallen:[],log:["Cửa sắt mở ra. ✦"]},stageMap(s,"mill",0,i=>i*5+1))});
  s.bonds={"griselda+reginald":{wins:4,habit:"cover"}}; s.saga={at:1,step:2,picks:[0],clips:3};
  return load(store({dm2:JSON.stringify(s)}));
};
const altered=async change=>{const s=played();change(s);return pack(s);};

test("A code brings back exactly the save it was made from",async()=>{
  const s=played(), code=await pack(s);
  assert.match(code,/^MM2\.[0-9a-z]+\.[\w-]+$/); assert.deepEqual(await unpack(code),s);
  assert.deepEqual(await unpack(` ${code.replace(/(.{60})/g,"$1\n")} `),s,"line breaks from a chat app are harmless");
  assert.ok(code.length<12000,`code has ${code.length} characters`);
});
test("The code also works where the browser cannot compress",async()=>{
  const real=globalThis.CompressionStream; globalThis.CompressionStream=undefined;
  try { const code=await pack(played()); assert.match(code,/^MM1\./); assert.deepEqual(await unpack(code),played()); }
  finally { globalThis.CompressionStream=real; }
});
test("A cut, edited or unrelated text is refused",async()=>{
  const code=await pack(played());
  for(const bad of ["","hello","MM2.a.b",code.slice(0,-9),code.replace("MM2","MM7"),code.slice(0,40)+"AAAA"+code.slice(44)])
    await assert.rejects(unpack(bad),/damaged/);
});
test("Content this version does not have is refused before anything is replaced",async()=>{
  for(const change of [s=>s.unlocked.push("nobody"),s=>s.J.main="nobody",s=>s.J.relics.push("nothing"),s=>s.J.delve.region="moon",s=>s.J.delve.map.nodes[1].foes.push("unheard"),s=>s.offers[0].keys.push("nobody"),s=>{s.stages.moon=[1]},s=>s.relics.push("nothing"),s=>s.version=9,s=>{delete s.history}])
    await assert.rejects(unpack(await altered(change)),/newer/);
  await assert.rejects(unpack(await altered(s=>s.J.xp.reginald="lots")),/damaged/);
});
test("A code from someone else cannot carry markup into the page",async()=>{
  const got=await unpack(await altered(s=>{s.J.delve.log.push('<img src=x onerror="alert(1)">');s.J.done={'"><b>':1};}));
  assert.doesNotMatch(JSON.stringify([got.J.delve.log,Object.keys(got.J.done)]).replace(/^\[|","|\["|"\]|"/g,""),/[<>]/);
  assert.ok(!got.J.delve.log.at(-1).includes('"'));
});
test("The replaced save is kept and can be brought back",()=>{
  const s=store({dm2:"mine"}); replaceSave({a:1},s);
  assert.deepEqual(s.o,{dm2:'{"a":1}',[KEPT]:"mine"});
  assert.ok(bringBack(s)); assert.deepEqual(s.o,{dm2:"mine",[KEPT]:'{"a":1}'});
  assert.equal(bringBack(store()),false);
  const full=store({dm2:"mine"}), set=full.setItem; full.setItem=function(k,v){ if(k==="dm2"&&v!=="mine") throw Error("full"); set.call(this,k,v); };
  assert.throws(()=>replaceSave({a:1},full)); assert.equal(full.o.dm2,"mine");
});
test("The summary names what matters",()=>{
  assert.deepEqual(summary(played()),{heroes:5,stages:2,chapter:2,told:false,team:["reginald","griselda","hilda"],level:3});
});
