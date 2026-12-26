// Main story state, kept across journeys: state.saga={at, step, picks, clips}.
// Steps: 0 talk, 1 errand, 2 stage, 3 decision. at===SAGA.length means the story is finished.
import { SAGA } from "../content/story/saga.js";
import { STORIES } from "../data.js";
import { stage } from "./petition.js";
import { cleared } from "./areas.js";

export function saga(state) {
  const s=state.saga??={at:0,step:0,picks:[],clips:0};
  // Witnesses may already be waiting, or turn up while the player is doing something else.
  if(chapterOf(s)?.errand.witnesses && s.step===1 && witnesses(state).length>=chapterOf(s).errand.witnesses) s.step=2;
  // The place may have been cleared before anybody asked for it.
  if(chapterOf(s) && s.step===2 && cleared(state,chapterOf(s).region)) s.step=3;
  return s;
}
const chapterOf=s=>SAGA[s.at];
export const chapter=state=>chapterOf(saga(state))??null;

// Anyone who told you their whole story: finished recruit lines and finished leader stories.
export function witnesses(state) {
  const friends=Object.keys(STORIES).filter(id=>state.unlocked.includes(id) && stage(state,id)===3);
  return [...new Set([...friends,...Object.keys(state.readEndings??{})])];
}
// Where the next conversation happens, or null.
export function meeting(state) {
  const s=saga(state), c=chapterOf(s);
  return c && (s.step===0 ? c.talk : s.step===1 && c.errand.place ? c.errand : null);
}
export function advance(state,event,value) {
  const s=saga(state), c=chapterOf(s), j=state.J;
  if(!c) return false;
  if(event==="talk") {
    const m=meeting(state);
    if(!m || !j || j.over || j.encounter || j.loc!=="town" || j.node!==m.place) return false;
    s.step++;
  } else if(event==="region") {
    // Clearing the region early still counts. The people you skipped catch up afterwards.
    if(value!==c.region || s.step===3) return false;
    s.step=3;
  } else if(event==="decide") {
    if(s.step!==3 || !Number.isInteger(value) || !c.decision.choices[value]) return false;
    s.picks[s.at]=value; s.at++; s.step=0;
  } else return false;
  return true;
}
// Lasting effects of the decisions.
export const pickOf=(state,at)=>saga(state).picks[at];
export const boons=state=>saga(state).picks.map((p,i)=>SAGA[i].decision.choices[p].boon);
