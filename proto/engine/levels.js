// Experience. LEVELS[n] is the total XP needed for level n+1. Each level costs more than the last.
// Level 10 opens the Advance and level 20 is the top.
export const LEVELS=[0,40,100,175,265,370,490,625,775,940,1200,1520,1910,2370,2910,3530,4240,5040,5940,6940];
export const MAX_LEVEL=LEVELS.length;
// Two more things to look forward to after the Advance. Both start with the ultimate, the part of a fight people watch.
export const VETERAN=15, LEGEND=20, VETERAN_GAUGE=25, LEGEND_GAUGE=40;
// The even match: foes grow with the leader, so no place is ever outgrown. Offered from level 4; the usual choice past level 10.
export const EVEN_FROM=4;
export const evenMatch=(state,level)=>!state.J?.daily && level>=EVEN_FROM && (state.even ?? level>10);
// How many levels that adds to the foes of a place. Relics carried in count for one each: without that, a party with five wins nearly every time.
// The reunion always counts them. Side trips leave no floor to grow stronger on, so they add one fewer.
// Every hero who has Advanced counts for two more: a branch is worth far more than the level it comes with.
export const ADVANCED_FOES=2;
export const advanced=state=>[state.J?.main,...(state.J?.party??[])].filter(k=>k && state.advances?.[k]!==undefined && levelAt(state.J.xp?.[k])>=10).length;
// always: harder trips match the party whatever the player chose for ordinary ones.
export const evenLevels=(state,level,region,always=false)=>{
  const on=always || evenMatch(state,level), grown=on ? Math.max(0,level-region.advice-(region.floors===1?1:0)) : 0;
  return grown + (on||region.invited ? (state.J?.relics?.length??0)+ADVANCED_FOES*advanced(state) : 0);
};
export const levelAt=(xp=0)=>LEVELS.findLastIndex(need=>xp>=need)+1;
// How far into the current level, 0 to 100.
export const progressAt=(xp=0)=>{
  const n=levelAt(xp);
  return n>=LEVELS.length ? 100 : (xp-LEVELS[n-1])/(LEVELS[n]-LEVELS[n-1])*100;
};
export const battleXp=(foes,level)=>20+foes*10+(level-1)*6;
// The Arena is safe, so it only teaches the basics.
export const ARENA_LEVEL=4;
export const arenaXp=(xp,gain,cap=ARENA_LEVEL)=>Math.max(0,Math.min(gain,LEVELS[cap-1]-(xp??0)));
// Nobody joins far behind: the leader's stories on the road bring a companion to at least this many levels below them.
export const CATCH_UP=2;
export const joinLevel=(j,id)=>Math.max(levelAt(j.xp?.[id]),levelAt(j.xp?.[j.main])-CATCH_UP);
export function catchUp(j,id) {
  const before=levelAt(j.xp?.[id]), to=joinLevel(j,id);
  if(to<=before) return 0;
  (j.xp??={})[id]=LEVELS[to-1];
  return to;
}
// Journeys saved when every level cost 40 XP keep the level they had reached.
export function convertXp(old) {
  const n=Math.min(10,1+Math.floor(old/40));
  return n>=10 ? LEVELS[9] : Math.round(LEVELS[n-1]+(old%40)/40*(LEVELS[n]-LEVELS[n-1]));
}
