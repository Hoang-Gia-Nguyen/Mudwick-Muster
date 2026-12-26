// Party bonds: the strip under the party, the talk itself and the page in the scrapbook.
import { HABITS } from "./content/story/bonds.js";
import { bonds, bondOf, pairsOf, hearts, talkOf, wantsTalk, habitsIn, TALK_AT, CLOSE_AT } from "./engine/bonds.js";
import { CHARACTERS } from "./data.js";
import { token } from "./stage.js";
import { kw } from "./kw.js";

const both=(pair,tr)=>pair.split("+").map(k=>CHARACTERS[k].name).join(tr(" and "," và "));
const heartLine=(bond,tr)=>`<span class="hearts" role="img" aria-label="${hearts(bond)}/2 ${tr("hearts","tim")}">${"♥".repeat(hearts(bond))}${"♡".repeat(2-hearts(bond))}</span>`;
const effect=(id,close,tr)=>kw(tr(...HABITS[id].text)+(close?" "+tr(...HABITS[id].more):""));

export function bondStrip(state,keys,tr) {
  if(keys.length<2) return "";
  const pairs=pairsOf(keys), waiting=pairs.filter(p=>wantsTalk(state,p));
  return `${waiting.map(p=>`<button class="talk bond" data-act="bond" data-k="${p}">♥ ${both(p,tr)} ${tr("have something to say","có chuyện muốn nói")}</button>`).join("")}
    <details class="bonds"><summary>♥ ${tr("Friendships","Tình đồng đội")} · ${pairs.map(p=>heartLine(bondOf(state,p),tr)).join(" ")}</summary>
    ${pairs.map(p=>{ const b=bondOf(state,p), left=(hearts(b)?CLOSE_AT:TALK_AT)-b.wins, h=HABITS[b.habit];
      return `<p class="tip"><b>${both(p,tr)}</b> ${heartLine(b,tr)}<br>${h?`${h.icon} ${tr(...h.name)}: ${effect(b.habit,hearts(b)===2,tr)} <button class="small" data-act="bond" data-k="${p}">${tr("Talk again","Nói lại chuyện này")}</button><br>`:""}${left>0?tr(`Win ${left} more fights together to earn the next heart.`,`Thắng cùng nhau thêm ${left} trận nữa để nhận trái tim tiếp theo.`):""}</p>`; }).join("")}
    ${state.J?.daily?`<p class="tip">${tr("Habits rest during the daily challenge.","Thói quen phối hợp không có tác dụng trong thử thách ngày.")}</p>`:""}</details>`;
}
export function bondScene(state,pair,at,tr) {
  const talk=talkOf(pair), [who,text]=talk.lines[at], last=at===talk.lines.length-1, bond=bondOf(state,pair);
  const actor=(id,side,on)=>`<div class="actor ${side} ${on?"speaking":""}">${token(id)}</div>`;
  return `<section class="novel fireside ${state.J?.delve?"marsh":""}">
    <div class="scene-heading"><span>♥ ${tr(...talk.title)}</span><button data-act="closedlg" aria-label="${tr("Close","Đóng")}">×</button></div>
    <div class="cast">${actor(talk.a,"left",who==="a")}${actor(talk.b,"right",who==="b")}</div>
    <div class="textbox"><div class="speaker"><b>${CHARACTERS[talk[who]].name}</b><small>${at+1} / ${talk.lines.length}</small></div>
      <div class="spoken" aria-live="polite">${tr(...text)}</div>
      ${last?`<p class="ask">${tr("What becomes a habit between them?","Từ nay hai người quen phối hợp thế nào?")}</p>`:""}
      <div class="story-buttons">${at>0?`<button data-act="prevline" aria-label="${tr("Previous","Câu trước")}">‹</button>`:""}
      ${last ? talk.habits.map(id=>`<button class="decision" data-act="habit" data-k="${pair}" data-h="${id}" aria-pressed="${bond.habit===id}"><b>${HABITS[id].icon} ${tr(...HABITS[id].name)}</b><small>${effect(id,hearts(bond)===2,tr)}</small></button>`).join("")
        : `<button class="primary" data-act="nextline">${tr("Next","Tiếp")} ›</button>`}</div>
    </div></section>`;
}
export function habitResult(state,pair,tr) {
  const b=bondOf(state,pair), h=HABITS[b.habit], close=hearts(b)===2;
  return `<section class="turning bond-made"><div class="duo">${pair.split("+").map(k=>token(k,"110px")).join(`<span class="hearts">♥</span>`)}</div>
    <h2>${h.icon} ${tr(...h.name)}</h2><p class="goal">${effect(b.habit,close,tr)}</p>
    <p>${close?tr("They will do it without thinking now.","Giờ hai người làm việc này không cần nghĩ nữa."):`${tr(`After ${CLOSE_AT} wins together:`,`Khi đủ ${CLOSE_AT} trận thắng cùng nhau:`)} ${kw(tr(...h.more))}`}</p>
    <p class="tip">${tr("Friendships stay with them in every journey. Talk again to change the habit.","Tình đồng đội được giữ qua mọi hành trình. Muốn đổi thói quen thì cho họ nói chuyện lại.")}</p>
    <button class="primary" data-act="closedlg">${tr("Carry on","Tiếp tục")}</button></section>`;
}
// After a win: who just grew closer.
export const bondNews=(state,pairs,tr)=>pairs?.length ? pairs.length>1 && pairs.every(p=>wantsTalk(state,p)) ? `<p class="goal bond-news">♥ ${tr(`${pairs.length} pairs of friends have something to say to each other`,`${pairs.length} cặp đồng đội có chuyện muốn nói với nhau`)}</p>` : `<p class="goal bond-news">${pairs.map(p=>`♥ ${both(p,tr)} ${wantsTalk(state,p)?tr("have something to say to each other","có chuyện muốn nói với nhau"):tr("are closer than ever","thân nhau hơn bao giờ hết")}`).join("<br>")}</p>` : "";
// Before a fight: which habits are in play. `apart` lists pairs who would need to stand together.
export function habitLine(state,party,tr) {
  return habitsIn(state,party.map(p=>p.key)).map(({between,habit})=>{
    const [x,y]=between.map(k=>party.find(p=>p.key===k)), h=HABITS[habit];
    const off=habit==="side" && Math.abs(x.col-y.col)+Math.abs(x.row-y.row)!==1;
    return `<span class="${off?"off":""}">${h.icon} ${tr(...h.name)}: ${both(between.join("+"),tr)}${off?` · ${tr("move them next to each other","hãy xếp họ đứng cạnh nhau")}`:""}</span>`;
  }).join("");
}
export function bondLog(state,tr) {
  const list=Object.entries(bonds(state)).filter(([p,b])=>hearts(b) && talkOf(p)).sort((a,b)=>b[1].wins-a[1].wins);
  if(!list.length) return "";
  return `<h3>♥ ${tr("Friendships","Tình đồng đội")} · ${list.length}</h3>${list.map(([p,b])=>{const t=talkOf(p);
    return `<details class="fall"><summary>${heartLine(b,tr)} ${both(p,tr)}${b.habit?` · ${HABITS[b.habit].icon} ${tr(...HABITS[b.habit].name)}`:""}</summary>${b.habit?t.lines.map(([who,x])=>`<p><b>${CHARACTERS[t[who]].name}:</b> ${tr(...x)}</p>`).join(""):`<p>${tr("They have not had their talk yet.","Hai người chưa kịp nói chuyện.")}</p>`}</details>`;}).join("")}`;
}
