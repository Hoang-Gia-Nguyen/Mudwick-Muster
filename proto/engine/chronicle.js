import founders from "../content/quests/founders.js";
import harbour from "../content/quests/harbour.js";
import market from "../content/quests/market.js";
import academy from "../content/quests/academy.js";
import wildwood from "../content/quests/wildwood.js";
import palace from "../content/quests/palace.js";
import { ahead, nodeOf } from "../path.js";

export const chronicles={...founders,...harbour,...market,...academy,...wildwood,...palace};
export const places={inn:["Inn","Nhà trọ"],tavern:["Tavern","Quán rượu"],customs:["Customs","Hải quan"],brawl:["Arena","Đấu trường"],ferry:["Ferry","Bến phà"],
  // The person to meet stands where they are met in the main story: Ada at the library, Pip at the newsroom, Bench at the square.
  library:["Old Library","Thư viện cũ"],square:["Square","Quảng trường"],newsroom:["Newsroom","Tòa soạn"]};
export const sites={
  altar:["rest stop","trạm nghỉ"],heal:["rest stop","trạm nghỉ"],
  chest:["chest","rương kho báu"],key:["iron door","cánh cửa sắt"],end:["way out","chặng cuối"]
};

// One personal story is followed at a time: state.J.follow says whose. Progress is kept per hero in state.chronicles.
export function beginChronicle(state) {
  const j=state.J; if(!j) return;
  if(!chronicles[j.follow]) { j.follow=j.main; delete j.personal; }
  j.personal??={...state.chronicles?.[j.follow]??{stage:0}};
}
// Telling a finished story again starts it from the beginning, so both endings can be seen.
export function follow(state,k) {
  const j=state.J; if(!chronicles[k] || !state.unlocked.includes(k) || j.delve || j.encounter) return false;
  const saved=state.chronicles?.[k];
  j.follow=k; j.personal=saved && saved.stage<4 ? {...saved} : {stage:0};
  return true;
}

// Where the clue waits: the right kind of stop if this stage has one, any chest or fire if not, and otherwise right before the boss.
const KIND={altar:"rest",heal:"rest",chest:"chest",key:"vault"};
export function trace(j) {
  if(j.personal?.stage!==1 || !j.delve?.map) return null;
  const site=chronicles[j.follow].site, list=ahead(j.delve);
  const own=list.find(n=>n.kind===KIND[site]);
  if(own) return {id:own.id,site};
  const other=list.find(n=>n.kind==="chest"||n.kind==="rest") ?? list.at(-1);
  return {id:other.id,site:other.kind==="chest"?"chest":other.kind==="rest"?"heal":"end"};
}

export function progress(state,event,value) {
  const j=state.J, q=j?.personal;
  if(!q || j.over || j.encounter || j.reward) return false;
  const story=chronicles[j.follow];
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
  } else if(event==="cross" && q.stage===3 && j.delve &&
    nodeOf(j.delve).kind==="end" && !j.delve.open) {
    q.stage=4;
    state.readEndings??={};
    state.readEndings[j.follow]=(state.readEndings[j.follow]??0)|(1<<q.choice);
  } else return false;
  state.chronicles??={};
  state.chronicles[j.follow]={...q};
  return true;
}
