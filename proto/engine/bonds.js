// Heroes who win together grow closer. state.bonds={"a+b":{wins,habit}}, kept between journeys. It only ever goes up.
import { CHARACTERS, CLASSES } from "../data.js";
import { HABITS, PAIRS, TRADESTALK } from "../content/story/bonds.js";

export const TALK_AT=2, CLOSE_AT=6;
const order=Object.keys(CLASSES);
export const bonds=state=>state.bonds??={};
export const pairOf=(a,b)=>[a,b].sort().join("+");
export const pairsOf=keys=>keys.flatMap((a,i)=>keys.slice(i+1).map(b=>pairOf(a,b)));
export const bondOf=(state,pair)=>bonds(state)[pair] ?? {wins:0,habit:null};
export const hearts=bond=>bond.wins>=CLOSE_AT ? 2 : bond.wins>=TALK_AT ? 1 : 0;
export const wantsTalk=(state,pair)=>{const b=bondOf(state,pair);return hearts(b)>0 && !b.habit;};

// Everyone still standing after a win. Returns the pairs that just gained a heart.
export function shareWin(state,keys) {
  return pairsOf(keys).filter(pair=>{
    const bond=bonds(state)[pair]??={wins:0,habit:null}, before=hearts(bond);
    bond.wins++;
    return hearts(bond)>before;
  });
}
export function talkOf(pair) {
  const [x,y]=pair.split("+");
  if(!CHARACTERS[x] || !CHARACTERS[y]) return null;
  for(const [a,b] of [[x,y],[y,x]]) if(PAIRS[`${a}+${b}`]) return {...PAIRS[`${a}+${b}`],a,b};
  const [a,b]=order.indexOf(CHARACTERS[x].cls)<=order.indexOf(CHARACTERS[y].cls) ? [x,y] : [y,x];
  return {...TRADESTALK[`${CHARACTERS[a].cls}+${CHARACTERS[b].cls}`],a,b};
}
// The habit can be changed by talking again, between fights only.
export function agree(state,pair,id) {
  const bond=bonds(state)[pair];
  if(!bond || !hearts(bond) || state.J?.encounter || !talkOf(pair)?.habits.includes(id)) return false;
  bond.habit=id;
  return true;
}
// What the battle needs. Daily journeys stay equal for everyone.
export function habitsIn(state,keys) {
  if(state.J?.daily) return [];
  return pairsOf(keys).map(pair=>({pair,bond:bondOf(state,pair)})).filter(({bond})=>HABITS[bond.habit])
    .map(({pair,bond})=>({between:pair.split("+"),habit:bond.habit,close:hearts(bond)===2}));
}
