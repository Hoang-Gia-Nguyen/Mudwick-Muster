// Dice checks. One hero makes the attempt: a die, plus what their trade is good at, plus experience.
// A 6 always works and a 1 never does, so nothing is certain and nothing is hopeless.
import { CHARACTERS } from "../data.js";
import { levelAt } from "./levels.js";
import { squad } from "./squad.js";

export const SKILLS={
  force:["Strength","Sức mạnh"], wits:["Wits","Đầu óc"], charm:["Charm","Ăn nói"], nimble:["Nimble hands","Khéo léo"],
};
export const TRADES={
  Brandisher:{force:2,charm:1}, Flailer:{force:2,nimble:1}, Poker:{wits:2,force:1}, Muddler:{wits:2,charm:1},
  Plinker:{nimble:2,wits:1}, Skulker:{nimble:2,charm:1}, Galloper:{charm:2,nimble:1},
};
export const levelBonus=level=>level>=8 ? 2 : level>=4 ? 1 : 0;
export const passes=(die,mod,need)=>die===6 || die>1 && die+mod>=need;
export const odds=(mod,need)=>[1,2,3,4,5,6].filter(die=>passes(die,mod,need)).length/6;

export function tester(j,who,skill,need) {
  const level=levelAt(j.xp?.[who]), trade=TRADES[CHARACTERS[who].cls]?.[skill]??0, seasoned=levelBonus(level);
  return {who,level,trade,seasoned,mod:trade+seasoned,chance:odds(trade+seasoned,need)};
}
// Everyone in the party, best chance first. Earlier party members win ties.
export const testers=(j,skill,need)=>squad(j)
  .map(k=>tester(j,k,skill,need)).sort((a,b)=>b.chance-a.chance);

// Rolls for one hero, or for the best one when nobody was named. Null when that hero is not here.
export function attempt(j,skill,need,die,who) {
  const list=testers(j,skill,need), one=who ? list.find(t=>t.who===who) : list[0];
  return one ? {...one,skill,need,die,total:die+one.mod,ok:passes(die,one.mod,need)} : null;
}
// The one who tried and failed takes the knock for the whole party, and learns something from it.
export const LESSON=15;
export function knock(j,who,share) {
  if(!j.delve) return 0; // HP only exists inside a stage
  const hp=j.hp[who]??1, loss=share*2;
  j.hp[who]=Math.max(Math.min(hp,.15),hp+loss);
  return j.hp[who]-hp;
}
