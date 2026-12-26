import { simulate } from "../sim.js";
// Plays fights like the coming one, so the player can see what a change of place or style is worth.
// It never uses the seed of the real fight, and it spends nothing.
export const RUNS=30;
// Most fights play out the same way whatever the dice, so exact replays would give the result away and hang on a single beat.
// Each run starts a little differently: up to SPREAD points of head start for either side, the same ones for every line-up.
const SPREAD=20;
export function rehearse(make,opts,runs=RUNS,from=0) {
  let wins=0, edge=0; // edge: how close it was, from -1 (they were untouched) to 1 (we were)
  for(let i=from+1;i<=from+runs;i++) {
    const start=side=>(opts.headStart?.[side]||0)+(Math.imul(i*2+side,0x9e3779b1)>>>8)%SPREAD;
    const res=simulate(make(),{...opts,seed:((opts.seed>>>0)^Math.imul(i,0x9e3779b1))>>>0,headStart:{0:start(0),1:start(1)}});
    if(res.result==="victory") wins++;
    const left=side=>{ const l=res.units.filter(u=>u.side===side); return l.reduce((n,u)=>n+Math.max(0,u.hp)/u.maxHp,0)/l.length; }; edge+=left(0)-left(1);
  }
  return {wins,runs,edge:edge/runs};
}
// 0 safe, 1 good, 2 even, 3 dangerous.
export const mood=({wins,runs})=>{const p=wins/runs;return p>=.9?0:p>=.7?1:p>=.4?2:3;};
// Smaller changes than this are only luck.
export const shift=(now,before)=>!before || Math.abs(now.wins-before.wins)<3 ? 0 : Math.sign(now.wins-before.wins);
