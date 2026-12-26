// Harder versions of a place that has been cleared. Each one opens after the one before it has been won.
// state.seals={region:highest dare won}, kept between journeys. journey.dare={at,tier} for the trip under way.
export const DARES=[
  {tier:1,up:2,stars:300,name:["Hard","Khó"]},
  {tier:2,up:5,stars:800,name:["Very hard","Rất khó"]},
  {tier:3,up:8,stars:1500,name:["Mad","Điên rồ"]}
];
const won=(state,id)=>state.history.some(h=>h.win && !h.daily && (["bridge","crypt"].includes(h.route)?"marsh":h.route??"marsh")===id);
export const sealOf=(state,id)=>Math.min(DARES.length,Number(state.seals?.[id])||0);
// The highest dare that can be picked here; 0 when none can.
export const openDare=(state,id)=>state.J?.daily || !["marsh","regret","press","reunion"].includes(id) || !(won(state,id)||sealOf(state,id)) ? 0 : Math.min(DARES.length,sealOf(state,id)+1);
export const dareAt=(state,id,tier)=>Number.isInteger(tier) && tier>0 && tier<=openDare(state,id) ? DARES[tier-1] : null;
// The usual 80 stars for each extra foe level are already in the score; stars is the total the card promises.
export const dareStars=j=>{const d=j.over?.win && DARES[j.dare?.tier-1]; return d ? d.stars-d.up*80 : 0;};
export function seal(state) {
  const d=state.J?.dare;
  if(!d?.tier || d.tier<=sealOf(state,d.at)) return false;
  (state.seals??={})[d.at]=d.tier; return true;
}
