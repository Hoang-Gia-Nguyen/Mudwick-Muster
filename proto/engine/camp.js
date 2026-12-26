import { bondOf, bonds, pairsOf, CLOSE_AT } from "./bonds.js";
// After an ordinary win the party can always eat or talk the fight over. The third idea changes from fight to fight.
const hp=(j,k)=>j.hp[k]??1, xp=(j,k)=>j.xp[k]??0;
const team=j=>[j.main,...j.party];
const lowest=j=>team(j).reduce((a,k)=>hp(j,k)<hp(j,a)?k:a);
const greenest=j=>team(j).reduce((a,k)=>xp(j,k)<xp(j,a)?k:a);
// The pair with the least history, as long as they are not close yet.
const strangers=(state,j)=>pairsOf(team(j)).filter(p=>bondOf(state,p).wins<CLOSE_AT).sort((a,b)=>bondOf(state,a).wins-bondOf(state,b).wins)[0];
export const NURSE=.8, NAP=.15, TUTOR=3;

export const CAMP={
  nurse:{fits:(s,j)=>team(j).length>1 && hp(j,lowest(j))<.55, who:(s,j)=>lowest(j), apply(s,j,who){ j.hp[who]=Math.min(1,hp(j,who)+NURSE); }},
  spark:{fits:(s,j)=>!j.charge, apply(s,j){ j.charge=25; }},
  scout:{fits:(s,j)=>j.delve?.camped!==j.delve?.floor, apply(s,j){ j.delve.sight=(j.delve.sight??0)+1; j.delve.camped=j.delve.floor; }},
  dawn:{fits:(s,j)=>j.watch%2===1, apply(s,j){ j.watch++; for(const k of team(j)) j.hp[k]=Math.min(1,hp(j,k)+NAP); }},
  tutor:{fits:(s,j)=>xp(j,greenest(j))<.8*xp(j,j.main), who:(s,j)=>greenest(j), apply(s,j,who){ j.xp[who]=xp(j,who)+TUTOR*(j.reward?.drill??0); }},
  tales:{fits:(s,j)=>!!strangers(s,j), who:strangers, apply(s,j,who){ const b=bonds(s)[who]??={wins:0,habit:null}; b.wins++; }}
};
// One idea that makes sense right now, and not the one from last time.
export function campIdea(state,roll) {
  const j=state.J, fit=Object.keys(CAMP).filter(k=>CAMP[k].fits(state,j)), fresh=fit.filter(k=>k!==j.camp), pool=fresh.length?fresh:fit;
  if(!pool.length) return null;
  const id=pool[roll%pool.length]; j.camp=id;
  return {id,who:CAMP[id].who?.(state,j)??null};
}
export function useCamp(state) {
  const idea=state.J.reward?.camp;
  if(!idea || !CAMP[idea.id]) return false;
  CAMP[idea.id].apply(state,state.J,idea.who); return true;
}
