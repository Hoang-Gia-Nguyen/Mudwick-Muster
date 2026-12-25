// How fast a finished battle is shown. Nothing here touches the fight itself: the frames are already decided.
export const HURRY=2.2;
// One ordinary foe left against at least two friends with clearly more health between them: the fight is over in all but name.
export function mopUp(units,isBoss) {
  const up=units.filter(u=>u.alive), foes=up.filter(u=>u.side===1), us=up.filter(u=>u.side===0);
  return foes.length===1 && !isBoss(foes[0].id) && us.length>1 && us.reduce((a,u)=>a+u.hp,0)>1.2*foes[0].hp;
}
// The speed of each frame. Ultimates and the last blow always play in full.
export function pacing(frames,units) {
  const side=Object.fromEntries(units.map(u=>[u.id,u.side])), boss=new Set(units.filter(u=>u.boss).map(u=>u.id));
  const now=fr=>fr.units.map(u=>({...u,side:side[u.id]}));
  if(units.filter(u=>u.side===1).length<2) return frames.map(()=>1); // a lone foe is the whole fight, not the end of one
  return frames.map((fr,i)=>{
    if(!i || fr.kind==="ult" || fr.kind==="turn" || !now(fr).some(u=>u.side===1 && u.alive)) return 1;
    return mopUp(now(frames[i-1]),id=>boss.has(id)) ? HURRY : 1;
  });
}
