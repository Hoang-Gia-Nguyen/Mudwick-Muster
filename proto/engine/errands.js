// The first six stages of each area as one storyline, and the beast book.
// state.beasts={creature:times beaten} is kept between journeys.
import { BESTIARY } from "../content/bestiary.js";
import { EXPEDITIONS } from "../content/expeditions.js";
import { ERRANDS } from "../content/story/errands.js";
import { cleared } from "./areas.js";

const pages=new Set(BESTIARY.map(([key])=>key));
export const beasts=state=>state.beasts??={};
export const clearedSite=(state,id)=>cleared(state,id);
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

// Lasting help from finished storylines. The daily stage stays equal for everyone.
export const helps=(state,perk)=>!state.J?.daily && ERRANDS.some(e=>e.perk===perk && finished(state,e));
