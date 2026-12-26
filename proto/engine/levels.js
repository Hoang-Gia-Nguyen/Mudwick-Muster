// Experience. LEVELS[n] is the total XP needed for level n+1. Each level costs more than the last.
// Level 10 opens the Advance and level 20 is the top.
export const LEVELS=[0,40,100,175,265,370,490,625,775,940,1200,1520,1910,2370,2910,3530,4240,5040,5940,6940];
export const MAX_LEVEL=LEVELS.length;
// Two more things to look forward to after the Advance. Both start with the ultimate, the part of a fight people watch.
export const VETERAN=15, LEGEND=20, VETERAN_GAUGE=25, LEGEND_GAUGE=40;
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
// Nobody is left far behind: whoever joins the team is brought to within this many levels of the strongest hero.
export const CATCH_UP=2;
export const strongest=j=>Math.max(1,...Object.values(j.xp??{}).map(levelAt));
export const joinLevel=(j,id)=>Math.max(levelAt(j.xp?.[id]),strongest(j)-CATCH_UP);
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
