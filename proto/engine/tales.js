// Small scenes on the road and in town: who may choose what, and what it costs.
import { CHARACTERS, RELICS, MAX_RELICS } from "../data.js";
import { TALES, TOWN_SCENES } from "../content/story/encounters.js";
import { CLIPPINGS } from "../content/story/saga.js";
import { saga } from "./saga.js";

export const sceneOf=(j,id)=>TOWN_SCENES[id]?.[((j.seed>>>0)%997+Math.floor(j.watch/2)+id.length)%TOWN_SCENES[id].length];
export function taleOf(j) {
  const d=j.delve, list=TALES[d.region??"marsh"];
  return list[((j.seed>>>0)%991+d.floor)%list.length];
}
export function previewTale(j,tale) {
  const party=[j.main,...j.party].filter(k=>CHARACTERS[k]);
  return {
    ...tale,
    voices:party.flatMap((k,i)=>tale.voices[CHARACTERS[k].cls] && party.findIndex(o=>CHARACTERS[o].cls===CHARACTERS[k].cls)===i ? [{who:k,line:tale.voices[CHARACTERS[k].cls]}] : []),
    options:tale.options.map(o=>({...o,allowed:!o.cls || party.some(k=>CHARACTERS[k].cls===o.cls)}))
  };
}
// Applies one choice. A bad roll hurts, but never kills.
export function settleTale(state,tale,index,roll) {
  const j=state.J, option=previewTale(j,tale).options[index];
  if(!option?.allowed) return null;
  const die=option.need ? roll(tale.id,index) : null;
  const out=option.need ? (die>=option.need ? option.win : option.lose) : option.out;
  const got=[], party=[j.main,...j.party];
  for(const k of party) {
    if(out.hp) { const hp=j.hp[k]??1; j.hp[k]=out.hp>0 ? Math.min(1,hp+out.hp) : Math.max(Math.min(hp,.15),hp+out.hp); }
    if(out.xp) j.xp[k]=(j.xp[k]??0)+out.xp;
  }
  if(out.hp) got.push(["hp",out.hp]);
  if(out.xp) got.push(["xp",out.xp]);
  if(out.charge) { j.charge=out.charge; got.push(["charge"]); }
  if(out.sight) { if(j.delve) j.delve.sight=(j.delve.sight??0)+1; else j.sight=1; got.push(["sight"]); }
  if(out.relic) {
    const pool=Object.keys(RELICS).filter(k=>!j.relics.includes(k));
    if(pool.length && j.relics.length<MAX_RELICS) { const k=pool[roll(tale.id+":relic",0)%pool.length]; j.relics.push(k); got.push(["relic",k]); }
    else { for(const k of party) j.xp[k]=(j.xp[k]??0)+20; got.push(["xp",20]); }
  }
  if(out.clip) {
    const s=saga(state);
    if(s.clips<CLIPPINGS.length) got.push(["clip",s.clips++]);
    else { for(const k of party) j.xp[k]=(j.xp[k]??0)+15; got.push(["xp",15]); }
  }
  return {text:out.text,die,need:option.need??null,got};
}
