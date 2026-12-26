import { CHARACTERS } from "../data.js";
import { bonds, pairsOf } from "./bonds.js";
import { squad } from "./squad.js";
// What each trade can do at a rest stop, besides sleeping and training. The party always gets one thing done.
const hp=(j,k)=>j.hp[k]??1, team=squad;
const mend=(j,who,share)=>who.forEach(k=>j.hp[k]=Math.min(1,hp(j,k)+share));
export const GUARD=.75, LIGHT=.35, NIBBLE=.2, HARD=3, SNARE=.85, SPARK=25;
export const FIRE={
  Brandisher:{fits:j=>team(j).length>1, apply(s,j,k){ mend(j,team(j).filter(x=>x!==k),GUARD); }},
  Flailer:{fits:()=>true, apply(s,j,k,drill){ j.xp[k]=(j.xp[k]??0)+HARD*drill; }},
  Poker:{fits:j=>!j.snare, apply(s,j){ mend(j,team(j),NIBBLE); j.snare=SNARE; }},
  Muddler:{fits:j=>!j.charge, apply(s,j){ mend(j,team(j),LIGHT); j.charge=SPARK; }},
  Plinker:{fits:j=>!j.prep, apply(s,j){ mend(j,team(j),LIGHT); j.prep=SPARK; }},
  Skulker:{fits:()=>true, quick:true, apply(s,j){ mend(j,team(j),LIGHT); }},
  Galloper:{fits:j=>team(j).length>1, apply(s,j){ mend(j,team(j),LIGHT); for(const p of pairsOf(team(j))) (bonds(s)[p]??={wins:0,habit:null}).wins++; }}
};
// One idea per trade in the party: [{trade, who}].
export function fireIdeas(j) {
  const seen=new Set();
  return team(j).flatMap(who=>{ const trade=CHARACTERS[who].cls; if(seen.has(trade) || !FIRE[trade]?.fits(j)) return []; seen.add(trade); return [{trade,who}]; });
}
// Returns whether half a day passes, or null when nobody here can do it.
export function byTheFire(state,trade,drill) {
  const j=state.J, idea=fireIdeas(j).find(x=>x.trade===trade);
  if(!idea) return null;
  FIRE[trade].apply(state,j,idea.who,drill);
  return {...idea,time:!FIRE[trade].quick};
}
