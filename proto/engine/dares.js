// Harder versions of a place that has been cleared. Each one opens after the one before it has been won.
// state.seals={region:highest dare won}, kept between journeys. journey.dare={at,tier} for the trip under way.
// up: foe levels on top of an even match, which harder trips always are. level: the leader level it suits, from the level the place itself suggests. From level 10 the Advance makes
// heroes much stronger, so these are measured with it (simulated wins at that level: about 95, 85 and 70%).
export const DARES=[
  {tier:1,up:4,stars:600,level:a=>a+3,name:["Hard","Khó"]},
  {tier:2,up:9,stars:1400,level:a=>Math.max(10,a+5),name:["Very hard","Rất khó"]},
  {tier:3,up:15,stars:2600,level:a=>Math.max(12,a+8),name:["Mad","Điên rồ"]}
];
import { REGIONS } from "./regions.js";
import { regionOpen } from "./saga.js";
import { evenLevels } from "./levels.js";
const won=(state,id)=>state.history.some(h=>h.win && !h.daily && (["bridge","crypt"].includes(h.route)?"marsh":h.route??"marsh")===id);
export const sealOf=(state,id)=>Math.min(DARES.length,Number(state.seals?.[id])||0);
// The highest dare that can be picked here; 0 when none can.
export const openDare=(state,id)=>state.J?.daily || !["marsh","regret","press","reunion"].includes(id) || !(won(state,id)||sealOf(state,id)) ? 0 : Math.min(DARES.length,sealOf(state,id)+1);
// The four big places: each counts once for a first win and once for every seal.
export const LANDS=["marsh","regret","press","reunion"];
export const landsAll=LANDS.length*(1+DARES.length);
export const landsDone=state=>LANDS.reduce((n,id)=>n+(won(state,id)||sealOf(state,id)?1:0)+sealOf(state,id),0);
// Foe levels added in all.
export const dareUp=(state,id,tier,level)=>evenLevels(state,level,REGIONS[id],true)+DARES[tier-1].up;
export const dareLevel=(id,tier)=>Math.min(20,DARES[tier-1].level(REGIONS[id].advice));
// The best next target there: a place not cleared yet if the leader is ready for it, otherwise the gentlest step left. tier 0 is the first win.
export function nextLand(state,level) {
  const steps=LANDS.filter(id=>regionOpen(state,id)).flatMap(id=>{
    const tier=won(state,id)||sealOf(state,id) ? sealOf(state,id)+1 : 0;
    return tier>DARES.length ? [] : [{id,tier,level:tier ? dareLevel(id,tier) : REGIONS[id].advice}];
  }).sort((a,b)=>a.level-b.level || a.tier-b.tier);
  return steps.find(x=>!x.tier && x.level<=level) ?? steps[0] ?? null;
}
export const dareAt=(state,id,tier)=>Number.isInteger(tier) && tier>0 && tier<=openDare(state,id) ? DARES[tier-1] : null;
// The usual 80 stars for each extra foe level are already in the score; stars is the total the card promises.
export const dareStars=j=>{const d=j.over?.win && DARES[j.dare?.tier-1]; return d ? d.stars-d.up*80 : 0;};
export function seal(state) {
  const d=state.J?.dare;
  if(!d?.tier || d.tier<=sealOf(state,d.at)) return false;
  (state.seals??={})[d.at]=d.tier; return true;
}
