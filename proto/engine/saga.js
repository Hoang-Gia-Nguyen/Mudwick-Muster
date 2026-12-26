// Main story state, kept across journeys: state.saga={at, step, picks, clips}.
// Steps: 0 talk, 1 errand, 2 region, 3 decision. at===SAGA.length means the story is finished.
import { levelAt } from "./levels.js";
import { REGIONS } from "./regions.js";
import { EXPEDITIONS } from "../content/expeditions.js";
import { SAGA } from "../content/story/saga.js";
import { STORIES, RELICS } from "../data.js";
import { stage } from "./petition.js";

export function saga(state) {
  const s=state.saga??={at:0,step:0,picks:[],clips:0};
  // Witnesses may already be waiting, or turn up while the player is doing something else.
  if(chapterOf(s)?.errand.witnesses && s.step===1 && witnesses(state).length>=chapterOf(s).errand.witnesses) s.step=2;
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
export function regionOpen(state,id) {
  const s=saga(state), i=SAGA.findIndex(c=>c.region===id);
  if(id==="reunion") return !!state.J && !state.J.daily && levelAt(state.J.xp?.[state.J.main])>=REGIONS.reunion.invited;
  if(i<0) return Object.hasOwn(EXPEDITIONS,id) && !state.J?.daily;
  return i===0 || s.at>i || (s.at===i && s.step>=2) || state.history.some(h=>h.win && h.route===id);
}
export const beaten=(state,id)=>state.history.some(h=>h.win && (REGIONS[h.route]?h.route:"marsh")===id);
// The order of the big places on the world map, and why the first one leads:
// a floor left behind, the chapter's destination, somewhere new, or simply the best fit for the leader's level.
export function mapOrder(state,level) {
  const all=Object.keys(REGIONS).filter(id=>!REGIONS[id].art), open=all.filter(id=>regionOpen(state,id)), s=saga(state);
  const paused=state.J?.retreat && (state.J.retreat.region??"marsh"), fresh=open.filter(id=>!beaten(state,id));
  const fit=open.filter(id=>REGIONS[id].advice<=level).at(-1) ?? open[0];
  const [lead,why]=open.includes(paused) ? [paused,"paused"] : s.step===2 && open.includes(chapterOf(s)?.region) ? [chapterOf(s).region,"story"] : fresh.length ? [fresh[0],"new"] : [fit,"fit"];
  return {why,ids:[lead,...open.filter(id=>id!==lead),...all.filter(id=>!open.includes(id))]};
}
// Lasting effects of the decisions.
export function startJourney(state,roll) {
  const j=state.J, [,debt,front]=saga(state).picks;
  const xp=(debt===1?40:0)+(front!==undefined?100:0);
  if(xp) state.J.startXp=xp;
  if(debt===0) { const pool=Object.keys(RELICS); j.relics.push(pool[roll%pool.length]); }
}
export function startExpedition(state) {
  const j=state.J, [bridge]=saga(state).picks;
  if(bridge===0) j.charge??=25;
  if(bridge===1) j.sight=(j.sight??0)+1;
}
export const boons=state=>saga(state).picks.map((p,i)=>SAGA[i].decision.choices[p].boon);
