import { simulate } from "../sim.js";
// Most fights play out the same way whatever the dice, so one exact replay can turn on a single beat. Each of these starts a little
// differently (up to SPREAD points of head start for either side): what wins most of them is a lesson, not a fluke.
const SPREAD=20;
export function similar(make,opts,runs=30,from=0) {
  let wins=0;
  for(let i=from+1;i<=from+runs;i++) {
    const shift=side=>(opts.headStart?.[side]||0)+(Math.imul(i*2+side,0x9e3779b1)>>>8)%SPREAD;
    if(simulate(make(),{...opts,seed:((opts.seed>>>0)^Math.imul(i,0x9e3779b1))>>>0,headStart:{0:shift(0),1:shift(1)}}).result==="victory") wins++;
  }
  return wins;
}
// After a lost fight: tries one change at a time in similar fights and keeps the one that wins most often.
// make(party) builds the field. Nothing is spent, and the dice of the real fight are never used.
export const ENOUGH=6; // wins out of 30: less than that may only be luck
export function lesson(make,party,opts) {
  const wins=(p,runs)=>similar(()=>make(p),opts,runs), base=wins(party), tries=[];
  party.forEach((x,i)=>{
    const change=y=>party.map((z,n)=>n===i?{...z,...y}:z);
    tries.push({kind:"style",key:x.key,style:1-x.styleIndex,party:change({styleIndex:1-x.styleIndex})});
    for(let col=0;col<3;col++) for(let row=0;row<3;row++) {
      const n=party.findIndex(z=>z.col===col && z.row===row); if(n===i || n>=0 && n<i) continue;
      const p=change({col,row}); if(n>=0) p[n]={...party[n],col:x.col,row:x.row};
      tries.push({kind:n<0?"move":"swap",key:x.key,with:party[n]?.key,from:x.col,col,row,party:p});
    }
  });
  if(party.some(x=>x.hpPct<.95)) tries.push({kind:"heal",party:party.map(x=>({...x,hpPct:1}))});
  // A short look at everything, then a full one at the best few.
  const best=tries.map(t=>({...t,wins:wins(t.party,8)})).sort((a,b)=>b.wins-a.wins).slice(0,4).map(t=>({...t,wins:wins(t.party)})).sort((a,b)=>b.wins-a.wins)[0];
  return {base,runs:30,best:best && best.wins-base>=ENOUGH ? best : null};
}
