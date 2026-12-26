// Losing moves a story of its own forward: state.falls={at, gift}. One scene per lost stage, then one gift for the next try.
import { FALLS, REGULARS, ARRIVALS, GIFTS } from "../content/story/falls.js";
import { FOES } from "../data.js";

export const falls=state=>state.falls??={at:0,gift:null};
export const watchOwned=state=>falls(state).at>=FALLS.length;
export const standOf=state=>watchOwned(state) ? .4 : undefined;

// Remembered on the lost stage itself, so reloading or reading twice shows the same scene.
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
// The daily stage stays equal for everyone, so the gift waits for the next ordinary one.
export function openGift(state) {
  const j=state.J, s=falls(state), id=s.gift;
  if(!id || j.daily) return null;
  s.gift=null;
  if(id==="lesson") j.study=true;
  if(id==="map") j.charge=25;
  if(id==="keepsake") j.prep=50;
  return id;
}
