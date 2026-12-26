// What is finished and what is left, in one list. Read only: every number comes from records the save already keeps.
import { CHARACTERS, STORIES } from "../data.js";
import { BESTIARY } from "../content/bestiary.js";
import { PAIRS } from "../content/story/bonds.js";
import { CUP } from "../content/story/cup.js";
import { ERRANDS } from "../content/story/errands.js";
import { EXPEDITIONS } from "../content/expeditions.js";
import { SAGA } from "../content/story/saga.js";
import { levelAt } from "./levels.js";
import { beasts, clearedSite, doneSites, finished } from "./errands.js";
import { bondOf, pairsOf, wantsTalk } from "./bonds.js";
import { chronicles } from "./chronicle.js";
import { cupWins, nextMatch } from "./cup.js";
import { stage } from "./petition.js";
import { saga } from "./saga.js";
import { landsAll, landsDone, nextLand } from "./dares.js";

const heroes=Object.keys(CHARACTERS).filter(id=>chronicles[id]), guild=Object.keys(STORIES), pairs=Object.keys(PAIRS);
const told=(state,id)=>!!state.readEndings?.[id];

export function ledger(state) {
  const j=state.J, party=[j.main,...j.party], level=levelAt(j.xp[j.main]), match=nextMatch(state), land=nextLand(state,level), lands=landsDone(state);
  const errand=ERRANDS.filter(e=>!finished(state,e)).sort((a,b)=>doneSites(state,b).length-doneSites(state,a).length)[0];
  return [
    {id:"saga",done:Math.min(SAGA.length,saga(state).at),all:SAGA.length,ready:true},
    {id:"lands",done:lands,all:landsAll,land,ready:lands>0 && !!land && level>=land.level},
    {id:"leaders",done:heroes.filter(id=>told(state,id)).length,all:heroes.length,who:told(state,j.main)?null:j.main,ready:!told(state,j.main)},
    {id:"guild",done:guild.filter(id=>stage(state,id)===3).length,all:guild.length,who:state.petition??null,ready:!!state.petition},
    {id:"cup",done:cupWins(state),all:CUP.length,ready:!!match && level>=match.level && !j.done.brawl},
    {id:"errands",done:ERRANDS.reduce((n,e)=>n+doneSites(state,e).length,0),all:ERRANDS.reduce((n,e)=>n+Object.keys(e.sites).length,0),errand:errand?.id??null,ready:!!errand && Object.keys(errand.sites).some(id=>!clearedSite(state,id) && level>=EXPEDITIONS[id].advice)},
    {id:"bonds",done:pairs.filter(p=>bondOf(state,p).habit).length,all:pairs.length,pair:pairsOf(party).find(p=>wantsTalk(state,p))??null,ready:pairsOf(party).some(p=>wantsTalk(state,p))},
    {id:"beasts",done:Object.keys(beasts(state)).length,all:BESTIARY.length,ready:false},
  ];
}
// Every strand counts the same, so a hundred beasts do not drown out three chapters.
export const progress=rows=>Math.floor(rows.reduce((n,r)=>n+Math.min(1,r.done/r.all),0)/rows.length*100);
// The main story leads until it is over. Then: friends waiting to talk, then whatever is ready, then the strand closest to its end.
export function suggest(rows) {
  const open=rows.filter(r=>r.done<r.all), ready=open.filter(r=>r.ready);
  return ready.find(r=>r.id==="saga") ?? ready.find(r=>r.id==="bonds") ?? [...(ready.length?ready:open)].sort((a,b)=>b.done/b.all-a.done/a.all)[0] ?? null;
}
