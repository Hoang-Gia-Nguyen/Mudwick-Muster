import { rehearse, RUNS } from "./rehearse.js";
// After a lost fight: tries one change at a time in similar fights and keeps the one that wins most often.
// make(party) builds the field. Nothing is spent, and the dice of the real fight are never used.
export const ENOUGH=6; // wins out of 30: less than that may only be luck
export function lesson(make,party,opts,rest=true) { // rest: whether going in with full HP is still a choice
  const wins=(p,runs)=>rehearse(()=>make(p),opts,runs).wins, base=wins(party), tries=[];
  party.forEach((x,i)=>{
    const change=y=>party.map((z,n)=>n===i?{...z,...y}:z);
    tries.push({kind:"style",key:x.key,style:1-x.styleIndex,party:change({styleIndex:1-x.styleIndex})});
    for(let col=0;col<3;col++) for(let row=0;row<3;row++) {
      const n=party.findIndex(z=>z.col===col && z.row===row); if(n===i || n>=0 && n<i) continue;
      const p=change({col,row}); if(n>=0) p[n]={...party[n],col:x.col,row:x.row};
      tries.push({kind:n<0?"move":"swap",key:x.key,with:party[n]?.key,from:x.col,col,row,party:p});
    }
  });
  if(rest && party.some(x=>x.hpPct<.95)) tries.push({kind:"heal",party:party.map(x=>({...x,hpPct:1}))});
  // A short look at everything, then a full one at the best few.
  const best=tries.map(t=>({...t,wins:wins(t.party,8)})).sort((a,b)=>b.wins-a.wins).slice(0,4).map(t=>({...t,wins:wins(t.party)})).sort((a,b)=>b.wins-a.wins)[0];
  return {base,runs:RUNS,best:best && best.wins-base>=ENOUGH ? best : null};
}
