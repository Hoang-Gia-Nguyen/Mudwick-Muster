import { simulate } from "../sim.js";
// Plays the coming fight many times with other dice, so the player can see what a change of place or style is worth.
// It never uses the seed of the real fight, and it spends nothing.
export const RUNS=30;
export function rehearse(make,opts,runs=RUNS) {
  let wins=0, falls=0;
  for(let i=1;i<=runs;i++) {
    const res=simulate(make(),{...opts,seed:((opts.seed>>>0)^Math.imul(i,0x9e3779b1))>>>0});
    if(res.result==="victory") wins++;
    if(res.units.some(u=>u.isMain && !u.alive)) falls++;
  }
  return {wins,falls,runs};
}
// 0 safe, 1 good, 2 even, 3 dangerous.
export const mood=({wins,runs})=>{const p=wins/runs;return p>=.9?0:p>=.7?1:p>=.4?2:3;};
// Smaller changes than this are only luck.
export const shift=(now,before)=>!before || Math.abs(now.wins-before.wins)<3 ? 0 : Math.sign(now.wins-before.wins);
