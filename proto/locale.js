// Swaps the display names of heroes and foes when the language changes, so every screen, log line and button reads the same word.
// Only names change. Ids, classes and numbers stay as they are, so the simulation is unaffected.
import { CHARACTERS, FOES, UNLOCK_HINT, STORIES, STATUS } from "./data.js";
import { HEROES, TERMS, STYLES, TITLES } from "./content/vi/names.js";
import { SCENES } from "./content/vi/scenes.js";
import { WORDS } from "./content/vi/words.js";

const swaps=[];
const swap=(object,field,vi)=>{ if(vi!==undefined) swaps.push([object,field,object[field],vi]); };
for(const [id,c] of Object.entries(CHARACTERS)) {
  const h=HEROES[id], rider=c.attack.rider?.status;
  if(!h) continue;
  swap(c,"name",h.name); swap(c,"knack",h.knack); swap(c.attack,"name",h.attack);
  swap(c,"terms",TERMS[id] ?? (rider?`${h.attack} gây ${WORDS[STATUS[rider].name]} khi trúng.`:""));
  for(const style of new Set(c.styles)) swap(style,"name",style.viName ?? STYLES[style.name]);
}
for(const move of new Set(Object.values(CHARACTERS).flatMap(c=>[c.skill,c.ult]))) swap(move,"name",move.viName ?? TITLES[move.name]);
for(const f of Object.values(FOES)) for(const part of [f,f.attack,f.skill,f.ult,f.turn,f.turn?.attack]) if(part) swap(part,"name",part.viName ?? WORDS[part.name]);
for(const id of Object.keys(UNLOCK_HINT)) swap(UNLOCK_HINT,id,STORIES[id]?`${TITLES[STORIES[id].guild]} · ${SCENES[id][0].title}`:"Người ta đồn trong đầm lầy có một yêu tinh mắc trong lưới ếch.");
export function localize(lang) { for(const [object,field,en,vi] of swaps) object[field]=lang==="vi"?vi:en; }
