// Larger pieces of markup shared by main.js: the region map, victory podium and the Advance.
import { CHARACTERS, FOES } from "./data.js";
import { REGIONS } from "./engine/regions.js";
import { regionOpen } from "./engine/saga.js";
import { TRIGGERS, ADVANCE_LEVEL, branchesOf, branchOf } from "./content/advance.js";
import { token } from "./stage.js";
import { splash } from "./ultimate.js";
import { levelAt, progressAt } from "./engine/levels.js";
import { chronicles } from "./engine/chronicle.js";

const looks={marsh:[new URL("./marsh.webp",import.meta.url).href,"troll"],regret:["media/crypt.webp","librarian"],press:["media/novel/press.webp","editor"]};
export function worldMap(state,level,tr) {
  const retreat=state.J.retreat, cleared=id=>state.history.some(h=>h.win && (REGIONS[h.route]?h.route:"marsh")===id);
  return `<h2>${tr("Where to?","Đi đâu đây?")}</h2>
    <p class="warn">${tr("If your leader falls out there, the journey ends. Fallen allies can be restored at an altar. You can only retreat at a floor's blue portal.","Đội trưởng gục ngã thì hành trình kết thúc. Đồng đội gục có thể hồi sinh ở bàn thờ. Chỉ rút lui được ở cổng xanh của mỗi tầng.")}</p>
    <div class="world">${Object.entries(REGIONS).map(([id,r])=>{
      if(r.art) return "";

      const paused=retreat && (retreat.region??"marsh")===id;
      if(!regionOpen(state,id)) return `<div class="region shut"><span class="view" style="background-image:linear-gradient(#071521a0,#071521e0),url(${looks[id][0]})"></span>
        <span class="say"><b>${tr(...r.name)}</b><small>🔒 ${tr(...r.locked)}</small></span></div>`;
      return `<button class="region" data-act="enterdelve" data-region="${id}">
        <span class="view" style="background-image:linear-gradient(transparent 40%,#071521d9),url(${looks[id][0]})">${token(looks[id][1],"88%")}</span>
        <span class="say">${cleared(id)?"":`<span class="new">${tr("Not cleared yet","Chưa chinh phục")}</span>`}
        <b>${tr(...r.name)}</b><small>${tr(...r.text)}</small>
        <small class="facts">${tr(`${r.floors} floors · suggested level ${r.advice}`,`${r.floors} tầng · nên đạt cấp ${r.advice}`)}${r.bonus?` · +${r.bonus} ★`:""}<br>${tr("Boss","Trùm")}: ${tr(...r.boss)}</small>
        ${level<r.advice?`<small>⚠ ${tr(`Your leader is level ${level}. Expect trouble.`,`Đội trưởng đang cấp ${level}. Sẽ vất vả đấy.`)}</small>`:""}
        ${paused?`<small>↩ ${tr(`Continue from floor ${retreat.floor}`,`Đi tiếp từ tầng ${retreat.floor}`)}</small>`:""}</span></button>`;
    }).join("")}</div>
    ${state.J.daily?"":`<details class="side-trips" ${REGIONS[retreat?.region]?.art?"open":""}>
      <summary>${tr("Side expeditions · 30","Thám hiểm phụ · 30")}</summary>
      <p>${tr("One floor. Defeat its boss and exit to end this journey. Main story objectives stay open.","Một tầng. Hạ trùm rồi ra cửa để kết thúc hành trình. Nhiệm vụ chính vẫn chờ bạn.")}</p>
      <div class="world">${Object.entries(REGIONS).filter(([,r])=>r.art).map(([id,r])=>`<button class="region" data-act="enterdelve" data-region="${id}">
        <span class="view" style="background-image:url(${r.art})">${token(r.guardian,"80%")}</span>
        <span class="say"><b>${cleared(id)?"✓ ":""}${tr(...r.name)}</b><small>${tr(...r.text)}</small>
        <small class="facts">${tr("Suggested level","Nên đạt cấp")} ${r.advice} · ${tr("Boss","Trùm")}: ${tr(...r.boss)}</small>
        ${retreat?.region===id?tr("Continue","Tiếp tục"):""}</span></button>`).join("")}</div></details>`}
    ${retreat?`<p class="tip">${tr("Starting a different place abandons the floor you left.","Vào nơi khác sẽ bỏ dở tầng bạn đang đi.")}</p>`:""}
    <p><button data-act="closedlg">${tr("Not yet","Để sau")}</button></p>`;
}

const within=progressAt;
export const canAdvance=(state,k)=>levelAt(state.J.xp[k]??0)>=ADVANCE_LEVEL && state.advances?.[k]===undefined && k!=="journeyman";
export function rank(state,k,tr) {
  const b=levelAt(state.J.xp[k]??0)>=ADVANCE_LEVEL && branchOf(k,CHARACTERS[k].cls,state.advances?.[k]);
  return b ? `<div class="rankline">♛ ${tr(...b.name)}</div>` :
    canAdvance(state,k) ? `<button class="advance-call" data-act="advance" data-k="${k}">♛ ${tr("Advance!","Thăng tiến!")}</button>` : "";
}
export function triumph(state,keys,gain,title,line,tr) {
  return `<div class="triumph"><div class="rays"></div><h2>${title}</h2><p>${line}</p>
    <div class="podium">${keys.map(k=>{
      const now=state.J.xp[k]??0, before=Math.max(0,now-(typeof gain==="object"?gain[k]??0:gain)), up=levelAt(now)>levelAt(before);
      return `<div>${token(k,"120px",levelAt(now)>=ADVANCE_LEVEL ? state.advances?.[k] : undefined)}<b>${CHARACTERS[k].name}</b>
        <div class="xp"><i style="--from:${up?0:within(before)}%;--to:${within(now)}%"></i></div>
        <small>${tr("Level","Cấp")} ${levelAt(now)} · ${Math.round((state.J.hp[k]??1)*100)}% ${tr("HP","máu")}</small>
        ${up?`<br><span class="up">▲ ${tr("Level up!","Lên cấp!")}</span>`:""}${rank(state,k,tr)}</div>`;
    }).join("")}</div></div>`;
}
export function crossroads(k,tr,again=false) {
  const c=CHARACTERS[k];
  return `<section class="crossroads"><div class="hero-art"><img src="${splash(k)}" alt=""></div>
    <h2>${c.name} ${tr("reaches a crossroads","đứng trước ngã rẽ")}</h2>
    <p>${tr("Level 10. Who are they, really? The choice is permanent and returns every time they reach level 10.","Cấp 10. Rốt cuộc họ là ai? Lựa chọn này là vĩnh viễn, và có hiệu lực mỗi lần họ đạt cấp 10.")}</p>
    ${again?`<p class="tip">${tr("Every hero now has two callings of their own, so your earlier pick was set aside. Choose again.","Giờ mỗi nhân vật có hai nhánh riêng, nên lựa chọn cũ đã được gỡ ra. Mời bạn chọn lại.")}</p>`:""}
    <div class="paths">${branchesOf(k,c.cls).map((b,i)=>`<button data-act="ascend" data-k="${k}" data-i="${i}">${token(k,"92px",i)}<b>${tr(...b.name)}</b><i>${b.vow===TRIGGERS[b.trigger]?"":`“${tr(...b.vow)}”`}</i><small>${tr(...b.text)}</small></button>`).join("")}</div>
    <button data-act="closedlg">${tr("Think about it","Để nghĩ thêm")}</button></section>`;
}
export function ascended(k,index,tr) {
  const b=branchesOf(k,CHARACTERS[k].cls)[index];
  return `<section class="ascension triumph"><div class="rays"></div>${token(k,"200px",index)}
    <h2>${tr(...b.name)}</h2><p><i>${b.vow===TRIGGERS[b.trigger]?"":`“${tr(...b.vow)}”`}</i></p><p class="rankline">${tr(...b.text)}</p>
    <button class="primary" data-act="closedlg">${tr("Onwards","Tiến lên")}</button></section>`;
}
export const biography=(k,tr)=>chronicles[k]?tr(...chronicles[k].bio):CHARACTERS[k].blurb;
export const guardianName=(b,t)=>b.foes.map(k=>t(FOES[k].name)).join(", ");
