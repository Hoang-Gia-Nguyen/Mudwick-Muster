// Losing moves a story of its own forward: state.falls={at, gift}. One scene per lost journey, then one gift for the next.
import { FALLS, REGULARS, ARRIVALS, GIFTS } from "../content/story/falls.js";
import { FOES, RELICS } from "../data.js";
import { MAX_RELICS } from "../content/relics.js";

export const falls=state=>state.falls??={at:0,gift:null};
export const watchOwned=state=>falls(state).at>=FALLS.length;
export const standOf=state=>watchOwned(state) ? .4 : undefined;

// Remembered on the lost journey itself, so reloading or reading twice shows the same scene.
export function recordFall(state,foes,region) {
  const boss=foes.find(id=>FOES[id]?.boss);
  state.J.over.fall={at:falls(state).at,by:ARRIVALS[boss]?boss:ARRIVALS[region]?region:"marsh",gift:null};
}
export function fallScript(state) {
  const fall=state.J?.over?.fall; if(!fall) return null;
  const scene=FALLS[fall.at] ?? REGULARS[(fall.at-FALLS.length)%REGULARS.length];
  return {...scene,lines:[["lily",ARRIVALS[fall.by]],...scene.lines]};
}
export function leaveGift(state,id) {
  const fall=state.J?.over?.fall;
  if(!fall || fall.gift || !GIFTS[id]) return false;
  fall.gift=id; falls(state).gift=id; falls(state).at=fall.at+1;
  return true;
}
// Daily journeys stay equal for everyone, so the gift waits for the next ordinary one.
export function openGift(state,roll) {
  const j=state.J, s=falls(state), id=s.gift;
  if(!id || j.daily) return null;
  s.gift=null; j.gift=id;
  if(id==="lesson") j.startXp=(j.startXp??0)+40;
  if(id==="map") { j.sight=(j.sight??0)+1; j.charge=25; }
  if(id==="keepsake") {
    const pool=Object.keys(RELICS).filter(k=>!j.relics.includes(k));
    if(j.relics.length<MAX_RELICS) j.relics.push(pool[roll%pool.length]);
  }
  return id;
}
