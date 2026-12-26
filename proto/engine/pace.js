// How fast a finished battle is shown. Nothing here touches the fight itself: the frames are already decided.
export const HURRY=2.2;
// A long battle warms up: the first exchanges play at the chosen speed, later ordinary actions a little faster.
export const WARM=[[24,1.55],[10,1.25]];
const ACTIONS=["attack","skill","move","skip","wait"];
// One ordinary foe left against at least two friends with clearly more health between them: the fight is over in all but name.
export function mopUp(units,isBoss) {
  const up=units.filter(u=>u.alive), foes=up.filter(u=>u.side===1), us=up.filter(u=>u.side===0);
  return foes.length===1 && !isBoss(foes[0].id) && us.length>1 && us.reduce((a,u)=>a+u.hp,0)>1.2*foes[0].hp;
}
// The speed of each frame. Ultimates and the last blow always play in full.
export function pacing(frames,units) {
  const side=Object.fromEntries(units.map(u=>[u.id,u.side])), boss=new Set(units.filter(u=>u.boss).map(u=>u.id));
  const now=fr=>fr.units.map(u=>({...u,side:side[u.id]}));
  const alone=units.filter(u=>u.side===1).length<2; // a lone foe is the whole fight, not the end of one
  let done=0;
  return frames.map((fr,i)=>{
    if(ACTIONS.includes(fr.kind)) done++;
    if(!i || fr.kind==="ult" || fr.kind==="turn" || !now(fr).some(u=>u.side===1 && u.alive)) return 1;
    if(!alone && mopUp(now(frames[i-1]),id=>boss.has(id))) return HURRY;
    return WARM.find(([after])=>done>after)?.[1] ?? 1;
  });
}
