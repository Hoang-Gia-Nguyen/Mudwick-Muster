// Moves a save between devices as a text code. Nothing leaves the browser unless the player copies it.
// "MM2.<check>.<gzip, base64url>", or "MM1" with plain text where the browser cannot compress.
import { CHARACTERS, FOES, RELICS } from "../data.js";
import { REGIONS } from "./regions.js";
import { load } from "./save.js";

export const KEPT="dm2-before", TRIAL="dm2-trial";
const LIMIT=2_000_000;

const checksum=text=>{ let h=2166136261; for(const c of text) { h^=c.codePointAt(0); h=Math.imul(h,16777619); } return (h>>>0).toString(36); };
const toText=bytes=>{ let s=""; for(const b of bytes) s+=String.fromCharCode(b); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); };
const toBytes=text=>Uint8Array.from(atob(text.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
async function pipe(bytes,stream) {
  const reader=new Blob([bytes]).stream().pipeThrough(stream).getReader(), parts=[]; let size=0;
  for(;;) {
    const {done,value}=await reader.read(); if(done) break;
    if((size+=value.length)>LIMIT) { reader.cancel(); throw Error("damaged"); }
    parts.push(value);
  }
  return new Uint8Array(await new Blob(parts).arrayBuffer());
}

export async function pack(state) {
  const json=JSON.stringify(state,(_,v)=>v instanceof Set ? [...v] : v), bytes=new TextEncoder().encode(json);
  const zip=typeof CompressionStream==="function";
  return `${zip?"MM2":"MM1"}.${checksum(json)}.${toText(zip ? await pipe(bytes,new CompressionStream("gzip")) : bytes)}`;
}

// Saved text ends up in the page, so a code from someone else must not carry markup.
function clean(v,depth=0) {
  if(depth>12) throw Error("damaged");
  if(typeof v==="string") return v.replace(/</g,"‹").replace(/>/g,"›").replace(/"/g,"”");
  if(Array.isArray(v)) return v.map(x=>clean(x,depth+1));
  if(v && typeof v==="object") return Object.fromEntries(Object.entries(v).filter(([k])=>k!=="__proto__").map(([k,x])=>[clean(k),clean(x,depth+1)]));
  return v;
}
const known=(table,ids)=>ids.every(id=>Object.hasOwn(table,id));
const numbers=o=>Object.values(o??{}).every(Number.isFinite);

// Throws "damaged" for a code that was cut short, "newer" for content this version does not have.
export async function unpack(text) {
  let json;
  try {
    const [head,sum,body]=text.replace(/\s+/g,"").split(".");
    if(!body || body.length>LIMIT || !["MM1","MM2"].includes(head)) throw 0;
    const bytes=toBytes(body);
    json=new TextDecoder().decode(head==="MM2" ? await pipe(bytes,new DecompressionStream("gzip")) : bytes);
    if(checksum(json)!==sum) throw 0;
  } catch { throw Error("damaged"); }
  let state;
  try { const plain=JSON.stringify(clean(JSON.parse(json))); state=load({getItem:()=>plain}); }
  catch { throw Error("newer"); }
  const j=state.J, list=x=>Array.isArray(x) ? x : [];
  if(!known(CHARACTERS,[...state.unlocked,...list(state.wary)]) || !known(FOES,Object.keys(state.beasts))) throw Error("newer");
  if(!numbers(state.beasts) || !Number.isFinite(state.cup)) throw Error("damaged");
  if(j) {
    const people=[j.main,...list(j.party),...list(j.bench),...list(j.offers),...list(j.cands).map(c=>c?.key)].filter(Boolean);
    const foes=[j.delve,j.retreat].flatMap(d=>[...list(d?.F?.monsters).map(m=>m?.type),...list(d?.map?.nodes).flatMap(n=>list(n?.foes))]).concat(list(j.encounter?.foes));
    const e=j.encounter; if(e && ![e.lvl,e.cup??0,e.xp??0,e.foeHp??1].every(Number.isFinite)) throw Error("damaged");
    const regions=[j.delve,j.retreat].filter(Boolean).map(d=>d.region??"marsh");
    if(!known(CHARACTERS,people) || !known(FOES,foes) || !known(RELICS,list(j.relics)) || !known(REGIONS,regions)) throw Error("newer");
    if(!numbers(j.xp) || !numbers(j.hp) || !Number.isFinite(j.seed) || !Number.isFinite(j.watch)) throw Error("damaged");
  }
  return state;
}

// What the player compares before choosing which save to keep.
export const summary=state=>({
  heroes:state.unlocked.length, journeys:state.journeys??state.history.length, chapter:Math.min(3,(state.saga?.at??0)+1), told:(state.saga?.at??0)>=3,
  leader:state.J && !state.J.over ? state.J.main ?? null : null, day:state.J ? 1+Math.floor((state.J.watch??0)/2) : 0,
});

// Puts another save in place. The one it replaces stays on this device and can be brought back.
export function replaceSave(state,storage=localStorage) {
  const old=storage.getItem("dm2"), next=JSON.stringify(state);
  if(old) storage.setItem(KEPT,old); else storage.removeItem(KEPT);
  try { storage.setItem("dm2",next); }
  catch(e) { if(old) storage.setItem("dm2",old); throw e; }
}
export function bringBack(storage=localStorage) {
  const kept=storage.getItem(KEPT), now=storage.getItem("dm2");
  if(!kept) return false;
  storage.setItem("dm2",kept);
  if(now) storage.setItem(KEPT,now); else storage.removeItem(KEPT);
  return true;
}
