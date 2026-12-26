import founders from "../content/quests/founders.js";
import harbour from "../content/quests/harbour.js";
import market from "../content/quests/market.js";
import academy from "../content/quests/academy.js";
import wildwood from "../content/quests/wildwood.js";
import palace from "../content/quests/palace.js";
import { lastFloor } from "./regions.js";
import { ahead, nodeOf } from "../path.js";

export const chronicles={...founders,...harbour,...market,...academy,...wildwood,...palace};
export const places={inn:["Inn","Nhà trọ"],tavern:["Tavern","Quán rượu"],customs:["Customs","Hải quan"],brawl:["Arena","Đấu trường"],ferry:["Ferry","Bến phà"],
  // The person to meet stands where they are met in the main story: Ada at the library, Pip at the newsroom, Bench at the square.
  library:["Old Library","Thư viện cũ"],square:["Square","Quảng trường"],newsroom:["Newsroom","Tòa soạn"]};
export const sites={
  altar:["rest stop","trạm nghỉ"],heal:["rest stop","trạm nghỉ"],
  chest:["chest","rương kho báu"],key:["iron door","cánh cửa sắt"],end:["way out","chặng cuối"]
};

export function beginChronicle(state) {
  const j=state.J;
  if(!j?.main || j.over || j.personal) return;
  const saved=state.chronicles?.[j.main];
  j.personal=saved && saved.stage<4 ? {...saved} : {stage:0};
}

// Where the leader's clue waits: the nearest stop of the right kind still ahead. If this road has none, any chest or
// rest stop will do, and the last stop never fails, so no choice of path can lose the story.
const KIND={altar:"rest",heal:"rest",chest:"chest",key:"vault"};
export function trace(j) {
  if(j.personal?.stage!==1 || !j.delve?.map) return null;
  const site=chronicles[j.main].site, list=ahead(j.delve);
  const own=list.find(n=>n.kind===KIND[site]);
  if(own) return {id:own.id,site};
  const other=list.find(n=>n.kind==="chest"||n.kind==="rest") ?? list.at(-1);
  return {id:other.id,site:other.kind==="chest"?"chest":other.kind==="rest"?"heal":"end"};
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
    if(!target || target.id!==j.delve.at)return false;
    q.stage=2;
  } else if(event==="choose" && q.stage===2 && (value===0 || value===1)) {
    q.choice=value;
    q.stage=3;
  } else if(event==="cross" && q.stage===3 && j.delve?.floor===lastFloor(j) &&
    nodeOf(j.delve).kind==="end" && !j.delve.open) {
    q.stage=4;
    state.readEndings??={};
    state.readEndings[j.main]=(state.readEndings[j.main]??0)|(1<<q.choice);
  } else return false;
  state.chronicles??={};
  state.chronicles[j.main]={...q};
  return true;
}
