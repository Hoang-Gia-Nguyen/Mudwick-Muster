// Areas and stages. Five areas of seven stages each: six small places, then the one the area is known for.
// A stage is two ordinary fights and a boss, and HP only counts inside it. state.stages={id:[stars per difficulty]}.
import { REGIONS, hosts } from "./regions.js";
import { ERRANDS } from "../content/story/errands.js";
import { TRAITS, TWISTS } from "../content/traits.js";
import { FOES } from "../data.js";
import { MAX_LEVEL, levelAt } from "./levels.js";

const sites=id=>Object.keys(ERRANDS.find(e=>e.id===id).sites);
export const AREAS=[
  {id:"marsh",errand:"fen",final:"marsh",name:["The Marsh","Đầm Lầy"]},
  {id:"coast",errand:"brine",final:"pier",name:["The Coast","Bờ Biển"]},
  {id:"crypt",errand:"marrow",final:"regret",name:["The Crypt","Hầm Mộ"]},
  {id:"library",errand:"quill",final:"press",name:["The Library","Thư Viện"]},
  {id:"clockwork",errand:"cog",final:"reunion",name:["The Clockworks","Xưởng Máy"]},
].map(a=>({...a,stages:[...sites(a.errand),a.final]}));
export const ORDER=AREAS.flatMap(a=>a.stages);
export const areaOf=id=>AREAS.find(a=>a.stages.includes(id)) ?? null;
export const stageNo=id=>{ const a=areaOf(id); return a ? `${AREAS.indexOf(a)+1}-${a.stages.indexOf(id)+1}` : ""; };

export const TIERS=[{name:["Normal","Thường"]},{name:["Hard","Khó"]},{name:["Very hard","Rất khó"]},{name:["Mad","Điên rồ"]}];
export const MAX_STARS=3;
// What a stage teaches in all, growing step by step, and the hero level that playing straight through brings along.
const lessonOf=n=>60+9.4*(n+1);
const taught=n=>Array.from({length:n},(_,i)=>lessonOf(i)).reduce((a,b)=>a+b,0);
export const stageXp=(id,tier=0)=>Math.round(lessonOf(Math.min(41,ORDER.indexOf(id)+tier*7)));
// The first two fights teach a little, the boss teaches the most.
export const fightXp=(id,tier,node)=>Math.round(stageXp(id,tier)*({one:.25,two:.3,end:.45}[node]??.1));
const HARD_LEVEL=[14,16,17,18,20];
export const stageLevel=(id,tier=0)=>tier>1 ? MAX_LEVEL : tier ? HARD_LEVEL[AREAS.indexOf(areaOf(id))] : levelAt(Math.round(taught(ORDER.indexOf(id))));
// How far the foes of a stage outgrow that level. Measured by playing thousands of stages with mixed parties, so that a
// level-matched party without any planning wins about nine times in ten, and about three in four on the last difficulty.
const MIGHT=[
  [-3,-2,-3,2,-3,-3,-1],[-3,-4,3,3,8,12,9],[12,13,9,13,15,18,11],[11,17,18,15,14,19,15],[18,17,15,14,19,15,4]
].flat();
const MIGHT_HARD=[
  [39,38,34,45,31,35,39],[16,19,40,23,23,42,21],[43,32,22,23,35,45,21],[26,20,33,22,21,41,19],[35,24,31,20,31,30,14]
].flat();
// The law of an area makes its fights a little harder or easier for mixed parties; this evens that out.
const TILT=[-2,0,-2,3,-2];
export const mightOf=(id,tier=0)=>{ const n=ORDER.indexOf(id), h=MIGHT_HARD[n], tilt=TILT[Math.floor(n/7)]; return [MIGHT[n],Math.round(h*.55)+tilt,h-2+tilt,h+8+tilt][tier]??0; };

// Which law holds on a stage: none on Normal, the area's own from Hard on.
export const lawOf=(id,tier=0)=>tier && areaOf(id) ? areaOf(id).id : undefined;

export const starsOf=(state,id,tier=0)=>state.stages?.[id]?.[tier]??0;
export const cleared=(state,id,tier=0)=>starsOf(state,id,tier)>0;
// Everything up to one stage past the furthest win is open, so older saves never have to walk back.
export function stageOpen(state,id,tier=0) {
  const at=ORDER.indexOf(id), area=areaOf(id);
  if(at<0 || !TIERS[tier]) return false;
  if(!tier) return at<=1+ORDER.findLastIndex(x=>cleared(state,x));
  return cleared(state,area.final,tier-1) && area.stages.indexOf(id)<=1+area.stages.findLastIndex(x=>cleared(state,x,tier));
}
export const areaOpen=(state,area)=>stageOpen(state,area.stages[0]);
export const tierOpen=(state,area,tier)=>stageOpen(state,area.stages[0],tier);
export const areaStars=(state,area,tier=0)=>area.stages.reduce((n,id)=>n+starsOf(state,id,tier),0);
// The next stage worth playing: first the road ahead, then the gentlest harder step left.
export function nextStage(state) {
  const left=TIERS.flatMap((_,tier)=>ORDER.filter(id=>stageOpen(state,id,tier) && !cleared(state,id,tier)).map(id=>({id,tier,level:stageLevel(id,tier)})));
  return left.find(x=>!x.tier) ?? left.sort((a,b)=>a.level-b.level || a.tier-b.tier)[0] ?? null;
}
// The next area to finish, which is where the next new hero comes from.
export function nextFinal(state) {
  const next=nextStage(state); if(!next) return null;
  const a=areaOf(next.id); return {area:a.id,id:a.final,tier:next.tier,left:a.stages.filter(id=>!cleared(state,id,next.tier)).length};
}
// Three stars: won, nobody fell, everyone above half health at the end.
export const rate=(hps)=>1+(hps.every(x=>x>0)?1:0)+(hps.every(x=>x>.5)?1:0);
// Keeps the best result. Says whether this was the first win here on this difficulty.
export function record(state,id,tier,stars) {
  const row=(state.stages??={})[id]??=[], before=row[tier]??0;
  for(let i=0;i<=tier;i++) row[i]??=0;
  row[tier]=Math.max(before,stars);
  return !before;
}
export const areasDone=state=>AREAS.reduce((n,a)=>n+TIERS.filter((_,t)=>cleared(state,a.final,t)).length,0);
export const areasAll=AREAS.length*TIERS.length;

// What waits between the second fight and the boss, on the first visit only: a scene, a relic, a fire or a locked door.
const EXTRA=[null,"event","chest","event","rest","vault","rest"];
export const extraOf=(state,id,tier=0)=>{
  if(id==="lotus" && !tier && !state.unlocked.includes("wick")) return "captive";
  const at=areaOf(id)?.stages.indexOf(id);
  return at===6 ? "rest" : tier || cleared(state,id) ? null : EXTRA[at]??null;
};
const plain=id=>[...new Set(Object.values(REGIONS[id].monsters).flat())].filter(k=>k!=="mimic");
// The boss table of a stage. Named guardians hold the third, sixth and last place; elsewhere the strongest local leads.
export function bossOf(id,tier=0,roll=()=>0) {
  const r=REGIONS[id], at=areaOf(id)?.stages.indexOf(id)??2;
  if(r.invited) return {foes:hosts(roll)};
  if(id==="marsh") return {foes:tier%2 ? ["inspector","clerk","slinger"] : ["troll","netter"]};
  if(id==="pier") return {foes:["crownedKraken","stormWalrusKing"]};
  if(at===6) return {foes:[r.guardian,...r.guards]};
  if(at===2 || at===5) return {foes:[r.guardian,r.guards[0]]};
  const crowd=plain(id), chief=[...crowd].sort((a,b)=>FOES[b].hp*FOES[b].power-FOES[a].hp*FOES[a].power)[0], traits=Object.keys(TRAITS);
  return {foes:[chief,...crowd.filter(k=>k!==chief).slice(0,2)],trait:traits[(ORDER.indexOf(id)+tier)%traits.length],elite:true};
}
// The whole stage in walking order, for the trail and for engine/chronicle.js.
export function stageMap(state,id,tier,roll) {
  const crowd=plain(id), pick=(n,salt)=>{ const bag=[...crowd]; return Array.from({length:n},(_,i)=>bag.splice(roll(salt+i)%bag.length,1)[0]).filter(Boolean); };
  const at=ORDER.indexOf(id), small=at<2 && !tier, one=pick(2,0), two=pick(3,10), twist=Object.keys(TWISTS)[(at+tier)%4];
  // Somebody the first fight did not show steps up in the second.
  const fresh=two.find(k=>!one.includes(k)) ?? two[0], cast=twist==="giant" ? [fresh] : twist==="pack" ? [fresh,fresh,fresh] : [fresh,...two.filter(k=>k!==fresh)].slice(0,small?2:3);
  const extra=extraOf(state,id,tier), boss=bossOf(id,tier,i=>roll(20+i));
  const stops=[{id:"start",kind:"start"},{id:"one",kind:"fight",foes:one},{id:"two",kind:"fight",foes:cast,trait:twist},...(extra?[{id:"extra",kind:extra}]:[]),{id:"end",kind:"end",...boss}];
  return {nodes:stops.map((n,i)=>({...n,row:i,next:stops[i+1]?[stops[i+1].id]:[]}))};
}
// The daily challenge: one stage a day out of those already open, always as strong as the party.
export function dailyStage(state,date,level) {
  const open=ORDER.filter(id=>stageOpen(state,id)), days=Math.floor(Date.parse(date)/86400000);
  const peer=ORDER.findLast(id=>stageLevel(id)<=level) ?? ORDER[0];
  return {id:open[days*7%open.length],level,might:mightOf(peer)};
}
