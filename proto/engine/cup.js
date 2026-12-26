// The Moat Cup. state.cup is the number of matches won, kept between journeys. Daily journeys have no cup and no help from it.
import { CUP, PARTNERS, RULES } from "../content/story/cup.js";
import { FORMATIONS, RELICS } from "../data.js";
import { MAX_RELICS } from "../content/relics.js";
import { ARENA_LEVEL, advanced, evenMatch, levelAt } from "./levels.js";

export const cupWins=state=>Math.max(0,Math.min(CUP.length,Math.floor(state.cup)||0));
export const nextMatch=state=>state.J?.daily ? null : CUP[cupWins(state)] ?? null;
// Winning teaches the trainers something too: practice pays up to a higher level on every later journey.
export const arenaLevel=state=>state.J?.daily ? ARENA_LEVEL : CUP.slice(0,cupWins(state)).reduce((n,m)=>m.teaches??n,ARENA_LEVEL);

// Paid in full whatever the level, but only once per match.
export const matchXp=match=>40+match.level*4;

// The visitors prepare for whoever comes. A relic is worth about four foe levels in a cup match, so each one carried adds three: still a help, never a free win.
// Levels past the suggested one and Advances count only when foes match the party ("Quái ngang sức"), as on the road.
export const CUP_RELIC=3, CUP_LEVEL=1.5, CUP_ADVANCED=3;
export function cupUp(state,match=nextMatch(state)) {
  const level=levelAt(state.J?.xp?.[state.J.main]), even=!!match && evenMatch(state,level);
  return {relics:match ? CUP_RELIC*(state.J?.relics?.length??0) : 0,
    party:even ? Math.floor(CUP_LEVEL*Math.max(0,level-match.level))+CUP_ADVANCED*advanced(state) : 0};
}
export function cupBattle(state) {
  const match=nextMatch(state); if(!match) return null;
  const {headStart,dark,foeHp}=RULES[match.rule] ?? {};
  const up=cupUp(state,match);
  return {foes:[...match.foes],lvl:match.lvl+up.relics+up.party,cup:cupWins(state),xp:matchXp(match),...(headStart?{headStart:{0:0,1:headStart}}:{}),...(dark?{dark}:{}),...(foeHp?{foeHp}:{})};
}
// The first day always meets the same two, so new players learn on a known fight. Partners keep one level below the leader.
export function practice(state,level) {
  const day=Math.floor(state.J.watch/2);
  if(!day || state.J.daily) return {foes:[...FORMATIONS.brawl.foes],lvl:1};
  return {foes:[...PARTNERS[(day-1)%PARTNERS.length]],lvl:Math.max(1,level-1)};
}
// A match counts once. Returns what was won, or null when it had been won before.
export function winMatch(state,at,roll) {
  if(state.J.daily || at!==cupWins(state) || !CUP[at]) return null;
  state.cup=at+1;
  const j=state.J, pool=Object.keys(RELICS).filter(k=>!j.relics.includes(k));
  const relic=CUP[at].prize==="relic" && j.relics.length<MAX_RELICS && pool.length ? pool[roll%pool.length] : null;
  if(relic) j.relics.push(relic);
  return {relic,teaches:CUP[at].teaches??null,last:at===CUP.length-1};
}
