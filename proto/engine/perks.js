// Lasting help the party has earned, in one place. The daily stage stays equal for everyone.
import { helps } from "./errands.js";
import { pickOf } from "./saga.js";
import { owe } from "./collection.js";

const plain=state=>!state.J?.daily;
// Stage XP on top of the usual, as a share.
export const extraXp=state=>plain(state) ? (helps(state,"lecture")?.1:0)+(pickOf(state,1)===1?.1:0)+(pickOf(state,2)!==undefined?.1:0) : 0;
// HP everyone gets back after an ordinary fight, and right before the boss.
export const afterFight=state=>helps(state,"harbour") ? .1 : 0;
export const beforeBoss=state=>helps(state,"scout") ? .15 : 0;
// The first fight of a stage.
export function openStage(state) {
  const j=state.J; if(!plain(state)) return;
  if(pickOf(state,0)===0) j.charge=Math.max(j.charge??0,25);
  if(pickOf(state,0)===1) j.prep=Math.max(j.prep??0,25);
}
// Relics promised once by a story. Returns the ones handed over now.
export function promised(state,roll) {
  const due=[["legacy",helps(state,"legacy")],["debt",pickOf(state,1)===0]].filter(([id,yes])=>yes && !state.given?.[id]);
  return due.map(([id],i)=>{ (state.given??={})[id]=true; return owe(state,roll+i*7); }).filter(Boolean);
}
// What a finished personal story leaves with its hero: 0 a head start on the ultimate, 1 a shield.
export const giftsOf=(state,keys)=>plain(state) ? Object.fromEntries(keys.map(k=>[k,[0,1].filter(i=>state.readEndings?.[k]&(1<<i))]).filter(([,g])=>g.length)) : {};
