// Which of the heroes the player owns would do better against the boss of a stage. Everything is rehearsed; nothing is spent.
// play(team,runs) rehearses that many fights and returns {wins,edge}. It stops for breath with pause(), so a phone stays responsive, and gives up when alive() says no.
export const FULL=30, WORTH=3, SHOWN=4, CLOSER=.12; // fewer extra wins than WORTH may only be luck
export async function scout({team,pool,size=3,play,pause=async()=>{},alive=()=>true}) {
  const now=team.length ? play(team,FULL) : {wins:0,edge:-1}, base=now.wins, slots=team.length<size ? [team.length] : team.map((_,i)=>i);
  if(base>=FULL-1) return {base,picks:[]};
  const with_=(k,slot)=>{ const t=[...team]; t[slot]=k; return t; }, look=async(list,runs)=>{ const out=[]; for(const [i,x] of list.entries()) { if(i%4===0) { await pause(); if(!alive()) return null; } out.push({...x,...play(with_(x.key,x.slot),runs)}); } return out.sort((a,b)=>b.wins-a.wins || b.edge-a.edge); };
  let list=await look(pool.filter(k=>!team.includes(k)).flatMap(key=>slots.map(slot=>({key,slot}))),5); if(!list) return null;
  // One place per hero from here on: the best of the three they could take.
  list=await look(list.filter((x,i)=>list.findIndex(y=>y.key===x.key)===i).slice(0,12),14); if(!list) return null;
  list=await look(list.slice(0,6),FULL); if(!list) return null;
  const picks=list.filter(x=>x.wins-base>=WORTH).slice(0,SHOWN);
  // Nobody wins it alone: then whoever brings the team closest, so a second change can finish the job.
  return {base,picks:picks.length || base>=FULL/2 ? picks : list.sort((a,b)=>b.edge-a.edge).filter(x=>x.edge-now.edge>=CLOSER).slice(0,2).map(x=>({...x,closer:true}))};
}
