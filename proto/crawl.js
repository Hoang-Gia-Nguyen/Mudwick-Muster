import {trace} from "./engine/chronicle.js";
import { squad } from "./engine/squad.js";
import { token } from "./stage.js";
import { FOES } from "./data.js";
import { WORDS } from "./content/vi/words.js";

export const foeName=(key,tr)=>tr(FOES[key].name,WORDS[FOES[key].name]??FOES[key].name);
// Painted tiles from media/delve.webp, by position in the sheet.
const ART={start:8,rest:12,captive:14,chest:15,vault:10};
const tile=index=>`<span class="tile-art" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*100/3}%"></span>`;
const NAMES={
  start:["The way in","Lối vào"],fight:["Fight","Trận đánh"],event:["A meeting on the road","Chuyện dọc đường"],
  rest:["Rest stop","Trạm nghỉ"],chest:["Chest","Rương kho báu"],vault:["Iron door","Cửa sắt"],captive:["Somebody in a net","Có người mắc lưới"],end:["Boss","Trùm"]
};
export const stopName=(n,tr)=>tr(...NAMES[n.kind]);
export const stopText=(n,tr)=>({
  event:tr("Somebody or something is waiting here. You choose what to do.","Có ai đó hoặc thứ gì đó đang đợi ở đây. Bạn chọn cách xử lý."),
  rest:tr("There is time for one thing: sleep, train, or wake a friend who fell.","Bạn có thời gian làm một việc: ngủ, tập luyện hoặc gọi đồng đội đã gục dậy."),
  chest:tr("There are two relics in here, and you may keep one.","Trong này có hai cổ vật, bạn được giữ một món."),
  vault:tr("Three relics wait behind a lock. Hilda or a permit can open it. Anyone else has to force the door.","Ba cổ vật nằm sau ổ khóa. Có Hilda hoặc giấy phép thì mở được, không thì phải phá cửa."),
  captive:tr("Someone is tangled in a net and could use your help.","Có người mắc trong lưới, đang cần bạn giúp."),
  end:tr("The boss of this stage is waiting.","Trùm của màn này đang đợi."),
  fight:tr("Somebody is in the way.","Có kẻ đang chặn đường."),
  start:tr("This is where the stage begins.","Màn chơi bắt đầu từ đây.")
})[n.kind];
const heart=n=>n.foes ? token(n.foes[0]) : n.kind==="event" ? "<b>?</b>" : tile(ART[n.kind]??ART.start);

// The whole stage as one short road. The party stands on it, so there is always an answer to "how much is left?".
export function trail(j,tr,face) {
  const d=j.delve, clue=trace(j)?.id, at=d.map.nodes.findIndex(n=>n.id===d.at);
  return `<ol class="trail" aria-label="${tr("The road through this stage","Đường đi trong màn này")}">${d.map.nodes.map((n,i)=>`<li class="${n.kind} ${i<at||i===at&&!d.open?"done":""} ${i===at?"here":""}" data-id="${n.id}" ${i===at?'aria-current="step"':""}>
    <span class="disc">${heart(n)}</span>${n.id===clue?'<i class="clue">✦</i>':""}${i===at?`<span class="walker">${face(squad(j)[0]??j.main)}</span>`:""}<small>${stopName(n,tr)}</small></li>`).join("")}</ol>`;
}
// The party walks from the old stop to the new one.
export function animateWalk(from,map) {
  const walker=map?.querySelector(".walker"), here=walker?.parentElement, old=from&&map.querySelector(`[data-id="${from}"]`);
  if(!old||old===here) return;
  const dx=old.offsetLeft-here.offsetLeft;
  walker.animate([{translate:`${dx}px 0`},{translate:`${dx*.66}px -10px`,rotate:"-5deg"},{translate:`${dx*.33}px -10px`,rotate:"5deg"},{translate:"0 0"}],{duration:520,easing:"ease-in-out"});
}

export function encounterIntro(box,b,tr) {
  const title=b.headStart?.[1]?tr("You are ambushed!","Phe mình bị phục kích!"):b.headStart?.[0]?tr("You strike first!","Phe mình ra tay trước!"):tr("Encounter","Chạm trán");
  const lead=b.foes.find(k=>FOES[k].boss)??b.foes[0];
  const ribbon=document.createElement("div");
  ribbon.className="contact";
  ribbon.setAttribute("aria-hidden","true");
  ribbon.innerHTML=`${token(lead,"80%")}<div><small>${title}</small><b>${foeName(lead,tr)}</b></div>`;
  box.append(ribbon);
  ribbon.animate([{translate:"-100% 0",opacity:0},{offset:.2,translate:"0",opacity:1},{offset:.78,translate:"0",opacity:1},{translate:"100% 0",opacity:0}],{duration:1100,easing:"ease-out"}).onfinish=()=>ribbon.remove();
}

