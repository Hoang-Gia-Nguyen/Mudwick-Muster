// Side expeditions as five storylines, and the beast book. Clears come from state.history, so older saves count.
// state.beasts={creature:times beaten} is kept between journeys.
import { BESTIARY } from "../content/bestiary.js";
import { EXPEDITIONS } from "../content/expeditions.js";
import { ERRANDS } from "../content/story/errands.js";
import { RELICS } from "../data.js";
import { MAX_RELICS } from "../content/relics.js";

const pages=new Set(BESTIARY.map(([key])=>key));
export const beasts=state=>state.beasts??={};
export const clearedSite=(state,id)=>state.history.some(h=>h.win && h.route===id);
export const errandOf=id=>ERRANDS.find(e=>Object.hasOwn(e.sites,id)) ?? null;
export const doneSites=(state,errand)=>Object.keys(errand.sites).filter(id=>clearedSite(state,id));
export const finished=(state,errand)=>doneSites(state,errand).length===Object.keys(errand.sites).length;

// Returns the creatures met for the first time. Expeditions cleared before the book existed fill in their own pages.
export function recordBeasts(state,foes) {
  const book=beasts(state), fresh=[...new Set(foes)].filter(k=>pages.has(k) && !book[k]);
  for(const k of foes) if(pages.has(k)) book[k]=(book[k]??0)+1;
  return fresh;
}
export function catchUp(state) {
  const book=beasts(state);
  for(const [id,r] of Object.entries(EXPEDITIONS)) if(clearedSite(state,id)) for(const k of [r.guardian,...r.guards]) book[k]??=1;
}

// Lasting help from finished storylines. Daily journeys stay equal for everyone.
export const helps=(state,perk)=>!state.J?.daily && ERRANDS.some(e=>e.perk===perk && finished(state,e));
export function errandJourney(state,roll) {
  const j=state.J;
  if(helps(state,"lecture")) j.startXp=(j.startXp??0)+40;
  if(helps(state,"legacy") && j.relics.length<MAX_RELICS) {
    const pool=Object.keys(RELICS).filter(k=>!j.relics.includes(k));
    j.relics.push(pool[roll%pool.length]);
  }
}
export function errandExpedition(state) {
  const j=state.J;
  if(helps(state,"scout")) j.sight=(j.sight??0)+1;
  if(helps(state,"harbour")) for(const k of [j.main,...j.party]) j.hp[k]=Math.min(1,(j.hp[k]??1)+.2);
}
