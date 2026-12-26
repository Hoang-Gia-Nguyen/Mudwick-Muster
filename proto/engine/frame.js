// The party as it is kept: one permanent band in state.J, and older saves brought over to it.
// state.frame=2 marks saves with areas and stages. Nothing a player had earned is taken away on the way.
import { CHARACTERS, RELICS } from "../data.js";
import { MAX_RELICS } from "../content/relics.js";
import { AREAS, ORDER, TIERS, cleared } from "./areas.js";
import { HEROES, promise } from "./collection.js";
import { beginChronicle } from "./chronicle.js";
import { TEAM } from "./squad.js";

const FIRST=["reginald","hilda","bardolph"];
export const newBand=(state,xp={})=>{
  const team=[...FIRST,...state.unlocked].filter((k,i,all)=>state.unlocked.includes(k) && HEROES.includes(k) && all.indexOf(k)===i).slice(0,TEAM);
  return {seed:Number.isFinite(state.seed)?state.seed:1,main:team[0],party:team.slice(1),watch:0,loc:"town",node:"tavern",prev:"tavern",done:{},items:[],flags:{},hp:{},xp,curve:2,styles:{},relics:[],stories:{},daily:null,delve:null,over:null};
};
// Finished journeys used to be the only record of what had been beaten.
function oldWins(state) {
  const stars=(id,tier)=>{ const row=state.stages[id]??=[]; for(let i=0;i<=tier;i++) row[i]=Math.max(row[i]??0,i===tier||!i?1:0); };
  for(const h of state.history) if(h.win && !h.daily) {
    const id=[undefined,null,"bridge","crypt"].includes(h.route) ? "marsh" : h.route;
    if(ORDER.includes(id)) stars(id,0);
  }
  for(const [id,tier] of Object.entries(state.seals??{})) if(AREAS.some(a=>a.final===id)) for(let i=1;i<=tier && TIERS[i];i++) { stars(id,i); state.stages[id][i]=1; }
}
export function moveIn(state) {
  state.stages??={}; state.relics??=[]; state.offers??=[]; state.given??={};
  if(state.frame!==2) {
    oldWins(state);
    const j=state.J, mine=j && !j.daily, band=newBand(state,mine ? j.xp??{} : {});
    if(mine) {
      const team=[j.main,...j.party??[]].filter(k=>CHARACTERS[k] && state.unlocked.includes(k));
      for(const k of [band.main,...band.party]) if(team.length<TEAM && !team.includes(k)) team.push(k);
      [band.main,...band.party]=team.slice(0,TEAM);
      state.relics=(j.relics??[]).filter(k=>RELICS[k]); band.relics=state.relics.slice(0,MAX_RELICS);
      Object.assign(band,{watch:j.watch??0,items:j.items??[],flags:j.flags??{},styles:j.styles??{},stories:j.stories??{},seed:j.seed??band.seed,personal:j.personal,follow:j.main});
    }
    state.J=band;
    // A thank-you for areas beaten before heroes could be chosen this way.
    for(const a of AREAS) if(cleared(state,a.final)) promise(state,a.id,0,i=>(band.seed>>>0)%997+a.id.length*7+i*13);
    state.history=state.history.slice(-50);
    for(const k of ["wary","pendingReissue","seals","even"]) delete state[k];
    state.frame=2;
  }
  state.J??=newBand(state);
  beginChronicle(state);
}
