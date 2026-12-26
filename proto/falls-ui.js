// The parlour scenes after a lost stage, and the gift for the next try.
import { FALLS, GIFTS, WATCH } from "./content/story/falls.js";
import { falls, fallScript, watchOwned } from "./engine/falls.js";
import { CHARACTERS } from "./data.js";
import { token } from "./stage.js";

const host=state=>state.J.main==="lily" ? "wisp" : "lily";
export function fallScene(state,at,tr) {
  const script=fallScript(state), [who,text]=script.lines[at], last=at===script.lines.length-1;
  const j=state.J, me=j.main, guest=script.lines.slice(0,at+1).some(l=>l[0]==="guest");
  const name=who==="guest" ? (j.over.fall.at>3 || at>2 ? tr("Death","Thần Chết") : tr("The visitor in black","Vị khách áo đen")) : CHARACTERS[who==="me"?me:host(state)].name;
  const actor=(id,side,on,extra="")=>`<div class="actor ${side} ${on?"speaking":""} ${extra}">${token(id)}</div>`;
  return `<section class="novel library parlour">
    <div class="scene-heading"><span>☾ ${tr(...script.title)}</span><button data-act="closedlg" aria-label="${tr("Close","Đóng")}">×</button></div>
    <div class="cast">${actor(me,"left",who==="me")}${guest && who!=="lily" ? actor("orrin","right",who==="guest","shade") : actor(host(state),"right",who==="lily")}</div>
    <div class="textbox"><div class="speaker"><b>${name}</b><small>${at+1} / ${script.lines.length}</small></div>
      <div class="spoken" aria-live="polite">${tr(...text)}</div>
      <div class="story-buttons">${at>0?`<button data-act="prevline" aria-label="${tr("Previous","Câu trước")}">‹</button>`:""}
      ${!last ? `<button class="primary" data-act="nextline">${tr("Next","Tiếp")} ›</button>`
        : j.over.fall.gift ? `<button class="primary" data-act="closedlg">${tr("Close","Đóng")}</button>`
        : Object.entries(GIFTS).map(([id,g])=>`<button class="decision" data-act="gift" data-k="${id}"><b>${tr(...g.label)}</b><small>${tr(...g.gain)}</small></button>`).join("")}</div>
    </div></section>`;
}
export function giftResult(state,tr) {
  const g=GIFTS[state.J.over.fall.gift], s=falls(state), left=FALLS.length-s.at;
  return `<section class="turning"><h2>${tr(...g.label)}</h2><p class="goal">✦ ${tr(...g.gain)}</p>
    ${s.at===FALLS.length?`<p class="goal">★ ${tr(...WATCH)}</p>`:""}
    <p>${left>0?tr("Lily writes your name on a chair in the back row. In pencil.","Lily viết tên bạn lên một chiếc ghế ở hàng cuối. Bằng bút chì."):tr("The visitor in black waves from the door. They are off to buy vases.","Vị khách áo đen đứng ở cửa vẫy tay. Người ấy đang đi mua thêm bình hoa.")}</p>
    <button class="primary" data-act="closedlg">${tr("Get some rest","Nghỉ ngơi đã")}</button></section>`;
}
// On the last page of a lost stage.
export function fallCard(state,tr) {
  const fall=state.J.over.fall; if(!fall) return "";
  const script=fallScript(state);
  return `<div class="finale"><h3>☾ ${tr("Afterwards","Chuyện sau đó")} · ${tr(...script.title)}</h3>
    ${fall.gift?`<p class="goal">✦ ${tr(...GIFTS[fall.gift].gain)}</p><button data-act="fall">${tr("Read again","Đọc lại")}</button>`
      :`<p class="tip">${tr("Somebody wakes up in a quiet room. Listen, then pick a small gift for your next stage.","Có người tỉnh dậy trong một căn phòng yên tĩnh. Nghe hết chuyện rồi chọn một món quà nhỏ cho màn sau.")}</p><button class="primary" data-act="fall">${tr("Open your eyes","Mở mắt ra")}</button>`}</div>`;
}
export function fallsLog(state,tr) {
  const at=falls(state).at; if(!at) return "";
  return `<h3>☾ ${tr("Lily’s parlour","Phòng tang lễ của Lily")} ${Math.min(at,FALLS.length)}/${FALLS.length}</h3>
    ${FALLS.slice(0,at).map((f,i)=>`<details class="fall"><summary>${i+1}. ${tr(...f.title)}</summary>${f.lines.map(([who,x])=>`<p><b>${who==="me"?tr("Your hero","Tướng của bạn"):who==="guest"?tr("Visitor","Vị khách"):"Lily"}:</b> ${tr(...x)}</p>`).join("")}</details>`).join("")}
    ${watchOwned(state)?`<p class="goal">★ ${tr(...WATCH)}</p>`:`<p class="tip">${tr("Each lost stage opens the next scene.","Mỗi lần thua một màn sẽ mở đoạn tiếp theo.")}</p>`}`;
}
