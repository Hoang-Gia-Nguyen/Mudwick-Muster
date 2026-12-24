import founders from "../content/quests/founders.js";
import harbour from "../content/quests/harbour.js";
import market from "../content/quests/market.js";
import academy from "../content/quests/academy.js";
import wildwood from "../content/quests/wildwood.js";
import palace from "../content/quests/palace.js";
import { lastFloor } from "./regions.js";

export const chronicles={...founders,...harbour,...market,...academy,...wildwood,...palace};
export const places={inn:["Inn","Nhà trọ"],tavern:["Tavern","Quán rượu"],customs:["Customs","Hải quan"],brawl:["Arena","Đấu trường"],ferry:["Ferry","Bến phà"]};
export const sites={
  altar:["restoration altar","bàn hồi sinh"],heal:["healing spring","suối hồi máu"],
  chest:["sealed chest","rương niêm phong"],key:["iron key","chìa khóa"],entrance:["blue portal","cổng xanh"]
};

export function beginChronicle(state) {
  const j=state.J;
  if(!j?.main || j.over || j.personal) return;
  const saved=state.chronicles?.[j.main];
  j.personal=saved && saved.stage<4 ? {...saved} : {stage:0};
}

export function trace(j) {
  if(j.personal?.stage!==1 || !j.delve) return null;
  const F=j.delve.F, site=chronicles[j.main].site;
  const chest=F.chests.find(c=>c.kind==="relic");
  const pos=site==="chest" ? chest && [chest.x,chest.y] : F[site];
  // Some floors have no locked door or altar. A sealed parcel waits at the portal.
  if(pos)return {pos,site};
  return chest ? {pos:[chest.x,chest.y],site:"chest"} : {pos:F.entrance,site:"entrance"};
}

export function progress(state,event,value) {
  const j=state.J, q=j?.personal;
  if(!q || j.over || j.encounter || j.reward) return false;
  const story=chronicles[j.main];
  if(event==="talk" && q.stage===0 && j.loc==="town" && value===story.place) {
    j.prev=j.node;
    j.node=value;
    q.stage=1;
  } else if(event==="find" && q.stage===1 && j.loc==="delve") {
    const target=trace(j);
    if(!target || !target.pos.every((v,i)=>v===j.delve.pos[i]))return false;
    q.stage=2;
  } else if(event==="choose" && q.stage===2 && (value===0 || value===1)) {
    q.choice=value;
    q.stage=3;
  } else if(event==="cross" && q.stage===3 && j.delve?.floor===lastFloor(j) &&
    j.delve.F.exit.every((v,i)=>v===j.delve.pos[i]) &&
    !j.delve.F.monsters.some(m=>m.id==="boss" && m.alive)) {
    q.stage=4;
    state.readEndings??={};
    state.readEndings[j.main]=(state.readEndings[j.main]??0)|(1<<q.choice);
  } else return false;
  state.chronicles??={};
  state.chronicles[j.main]={...q};
  return true;
}
