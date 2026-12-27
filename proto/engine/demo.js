// A short show fight for one hero, so the player can see them at work before choosing. Nothing in the save is touched.
import { CHARACTERS } from "../data.js";
import { buildSetup, simulate } from "../sim.js";

const PROVEN=["reginald","bardolph"];
export const DEMO_FOES=["brute","toad","netter"], LONGEST=36;
const lineUp=keys=>{ const used=new Set(); return keys.map(({key,level,style=0,branch,hpPct})=>{ let [col,row]=CHARACTERS[key].styles[style].home; for(let t=0;t<12 && used.has(col+","+row);t++) { row=(row+1)%3; if(t%3===2) col=(col+1)%3; } used.add(col+","+row); return {key,level,col,row,styleIndex:style,branch,hpPct}; }); };
// What the hero under the lights does in a frame: skill, forte or ult.
export const shown=(fr,id="p0")=>fr.actor===id && ["skill","forte","ult"].includes(fr.kind) ? fr.kind : null;
// Plays the fight with several seeds and keeps the one that shows the most of the hero in the shortest time.
export function demo({key,level=5,style=0,branch,mates=[]},proven=false) {
  const make=(gauge,foeHp,at)=>{ const s=buildSetup(lineUp([{key,level,style,branch},...mates.filter(m=>m.key!==key).slice(0,2).map(m=>({...m,hpPct:.6}))]),DEMO_FOES,{lvl:level,might:-4,foeHp}); s.units[0].gauge=gauge; s.units[0].charge=at; return s; };
  let best=null;
  for(const [gauge,foeHp,charge] of [[70,2.2,0],[100,2.2,60],[100,4,60]]) for(let seed=1;seed<=16 && !(best?.kinds.length===3 && best.frames.length<20);seed++) {
    const setup=make(gauge,foeHp,charge), {frames}=simulate(setup,{seed}), at={};
    frames.slice(0,LONGEST).forEach((fr,i)=>{ const what=shown(fr); if(what) at[what]??=i; });
    const kinds=Object.keys(at), end=kinds.length ? Math.max(...Object.values(at)) : 11, score=kinds.length*30+("ult" in at?60:0)-end;
    if(!best || score>best.score) best={score,seed,units:setup.units,frames:frames.slice(0,end+2),kinds};
  }
  // Some heroes only shine next to somebody who takes the blows, so an unlucky pair makes room for a proven one.
  return best.kinds.includes("ult") || proven ? best : demo({key,level,style,branch,mates:PROVEN.map(k=>({key:k,level}))},true);
}
