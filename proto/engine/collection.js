// The hero collection and the relic shelf. Both only ever grow, and nothing here is bought or rolled again.
import { CHARACTERS, RELICS } from "../data.js";
import { MAX_RELICS } from "../content/relics.js";
import { catchUp } from "./levels.js";
import { TEAM, teamOf } from "./squad.js";

export const HEROES=Object.keys(CHARACTERS).filter(k=>k!=="journeyman");
export const missing=state=>HEROES.filter(k=>!state.unlocked.includes(k));

// Beating the last stage of an area on a new difficulty lets the player choose one new hero out of three.
// The three are settled at once, so looking away or reloading never changes them.
export const offerOf=state=>{
  const offer=state.offers?.[0]; if(!offer) return null;
  const keys=offer.keys.filter(k=>!state.unlocked.includes(k));
  return keys.length ? {...offer,keys} : null;
};
// Fills a list up to three heroes nobody else has promised.
function gather(state,start,roll) {
  const taken=new Set((state.offers??=[]).flatMap(o=>o.keys)), free=missing(state).filter(k=>!taken.has(k)), keys=start.filter(k=>free.includes(k)), pool=free.filter(k=>!keys.includes(k));
  while(pool.length && keys.length<3) {
    // Three different trades whenever that is possible, so the choice is about how to play.
    const fresh=pool.filter(k=>!keys.some(x=>CHARACTERS[x].cls===CHARACTERS[k].cls)), list=fresh.length?fresh:pool;
    const k=list[roll(keys.length)%list.length]; keys.push(k); pool.splice(pool.indexOf(k),1);
  }
  return keys;
}
// Who waits at the end of an area, shown before the player gets there. They stay the same three; only one who joins some other way is replaced.
export function waiting(state,area,tier,roll) {
  const e=state.eyeing, same=e?.area===area && e.tier===tier, keys=gather(state,same?e.keys:[],roll);
  if(!same || keys.join()!==e.keys.join()) state.eyeing={area,tier,keys};
  return keys;
}
export function promise(state,area,tier,roll) {
  const keys=waiting(state,area,tier,roll); delete state.eyeing;
  if(keys.length) state.offers.push({area,tier,keys});
  return keys;
}
export function chooseHero(state,k) {
  while(state.offers?.length && !offerOf(state)) state.offers.shift();
  if(!offerOf(state)?.keys.includes(k)) return false;
  state.offers.shift(); state.unlocked.push(k); catchUp(state.J,k);
  return true;
}

// Puts a hero into a slot. Someone already on the team trades places instead.
export function field(state,k,slot) {
  const j=state.J; if(!state.unlocked.includes(k) || j.delve || j.encounter || !(slot>=0 && slot<TEAM)) return false;
  const team=teamOf(j), at=team.indexOf(k);
  if(at>=0 && at===slot) return false;
  if(at>=0) { if(slot>=team.length) return false; [team[at],team[slot]]=[team[slot],team[at]]; } else team[Math.min(slot,team.length)]=k;
  [j.main,...j.party]=team; catchUp(j,k);
  return true;
}

// Relics: state.relics is everything owned, state.J.relics the few that are carried.
export const shelf=state=>state.relics??=[];
export function gainRelic(state,k) {
  if(!RELICS[k] || shelf(state).includes(k)) return false;
  shelf(state).push(k); if(state.J.relics.length<MAX_RELICS) state.J.relics.push(k);
  return true;
}
export function dropRelic(state,k) {
  state.relics=shelf(state).filter(x=>x!==k); state.J.relics=state.J.relics.filter(x=>x!==k);
}
// Puts a relic on or takes it off. With no room left, `i` says whose place it takes.
export function wear(state,k,i) {
  const j=state.J; if(!shelf(state).includes(k) || j.delve) return false;
  if(j.relics.includes(k)) j.relics=j.relics.filter(x=>x!==k);
  else if(j.relics.length<MAX_RELICS) j.relics.push(k); else if(j.relics[i]) j.relics[i]=k; else return false;
  return true;
}
export const unfound=state=>Object.keys(RELICS).filter(k=>!shelf(state).includes(k));
export function draw(state,n,roll) {
  const pool=unfound(state), out=[];
  while(pool.length && out.length<n) out.push(pool.splice(roll(out.length)%pool.length,1)[0]);
  return out;
}
export function owe(state,roll) { const [k]=draw(state,1,()=>roll>>>0); return k && gainRelic(state,k) ? k : null; }
