import { CHARACTERS } from "../data.js";
import { bonds, pairOf } from "./bonds.js";
import { attempt } from "./checks.js";
import { catchUp } from "./levels.js";
// Heroes who fell last time come back Wary. Each waits somewhere in town until somebody goes and makes it right.
export const SPOTS=["inn","library","square","newsroom","ferry"], SORRY=5;
const sum=s=>[...s].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);
export const spotOf=k=>SPOTS[sum(k)%SPOTS.length];
export const ready=state=>state.unlocked.filter(k=>!state.wary.includes(k)).length;
// Who is waiting in town right now. Daily journeys leave old quarrels alone.
export function sulking(state) {
  const j=state.J;
  return !j?.main || j.daily || j.over || j.loc!=="town" ? [] : state.wary.filter(k=>CHARACTERS[k] && k!==j.main);
}
// "sorry": one of the party tries to find the words. If they don't, it takes a watch of listening. "dinner": always a watch, and it brings the hero closer to the leader.
// Either way the quarrel is over, so this can never leave a hero locked away.
export function makeAmends(state,k,how,die,who) {
  const j=state.J;
  if(!sulking(state).includes(k) || j.encounter || !["sorry","dinner"].includes(how)) return null;
  const check=how==="sorry" ? attempt(j,"charm",SORRY,die,who) : null;
  if(how==="sorry" && !check) return null;
  const watch=check?.ok ? 0 : 1;
  j.watch+=watch;
  if(how==="dinner") (bonds(state)[pairOf(j.main,k)]??={wins:0,habit:null}).wins++;
  state.wary=state.wary.filter(x=>x!==k);
  const joined=j.party.length<2;
  if(joined) { j.party.push(k); catchUp(j,k); } else if(!j.bench.includes(k)) j.bench.push(k);
  return {k,how,check,watch,joined};
}
