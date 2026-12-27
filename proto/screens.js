// Larger pieces of markup shared by main.js: the victory podium, the page after a stage and the Advance.
import { CHARACTERS, FOES } from "./data.js";
import { REGIONS } from "./engine/regions.js";
import { TRIGGERS, ADVANCE_LEVEL, branchesOf, branchOf } from "./content/advance.js";
import { token } from "./stage.js";
import { foeName } from "./crawl.js";
import { LAST_WORDS } from "./content/story/lastwords.js";
import { splash } from "./ultimate.js";
import { levelAt, progressAt, MAX_LEVEL, VETERAN, LEGEND, VETERAN_GAUGE, LEGEND_GAUGE } from "./engine/levels.js";
import { TIERS, stageNo } from "./engine/areas.js";
import { teamOf } from "./engine/squad.js";
import { chronicles } from "./engine/chronicle.js";

// The branch a hero shows: only from the Advance level on.
export const branchAt=(state,k)=>levelAt(state.J.xp[k])>=ADVANCE_LEVEL ? state.advances?.[k] : undefined;
const within=progressAt;
// What the levels after the Advance bring.
export const milestone=(level,tr)=>level===VETERAN ? tr(`Veteran: starts every fight with ${VETERAN_GAUGE}% more of the ultimate ready.`,`Lão luyện: vào trận đã có thêm ${VETERAN_GAUGE}% thanh tuyệt chiêu.`)
  : level===LEGEND ? tr(`Legend: keeps ${LEGEND_GAUGE}% of the ultimate after using it.`,`Huyền thoại: tung tuyệt chiêu xong vẫn còn ${LEGEND_GAUGE}% thanh.`) : "";
// The next thing to reach for, on the party card.
export function ahead(level,tr) {
  const next=level<ADVANCE_LEVEL ? 0 : level<VETERAN ? VETERAN : level<LEGEND ? LEGEND : 0;
  return next ? `<div class="ahead">${tr("At level","Tới cấp")} ${next}: ${milestone(next,tr)}</div>` : level>=MAX_LEVEL ? `<div class="ahead">✦ ${tr("Highest level","Cấp cao nhất")}</div>` : "";
}
export const canAdvance=(state,k)=>levelAt(state.J.xp[k]??0)>=ADVANCE_LEVEL && state.advances?.[k]===undefined && k!=="journeyman";
export function rank(state,k,tr) {
  const b=levelAt(state.J.xp[k]??0)>=ADVANCE_LEVEL && branchOf(k,CHARACTERS[k].cls,state.advances?.[k]);
  return b ? `<div class="rankline">♛ ${tr(...b.name)}</div>` :
    canAdvance(state,k) ? `<button class="advance-call" data-act="advance" data-k="${k}">♛ ${tr("Advance!","Thăng tiến!")}</button>` : "";
}
// Beating a boss gets its own picture: whoever lost, flat on their back, with something to say about it.
const felledPicture=(felled,tr)=>`<div class="felled">${felled.map(k=>`<figure><blockquote>${tr(...LAST_WORDS[k])}</blockquote><div>${token(k,"150px")}</div><figcaption>${foeName(k,tr)}</figcaption></figure>`).join("")}</div>`;
export function triumph(state,keys,gain,title,line,tr,felled=[]) {
  return `<div class="triumph ${felled.length?"over-boss":""}"><div class="rays"></div>${title?`<h2>${title}</h2>`:""}${felled.length?felledPicture(felled,tr):""}<p class="gain">${line}</p>
    <div class="podium">${keys.map(k=>{
      const now=state.J.xp[k]??0, before=Math.max(0,now-(typeof gain==="object"?gain[k]??0:gain)), up=levelAt(now)>levelAt(before);
      return `<div>${token(k,"120px",levelAt(now)>=ADVANCE_LEVEL ? state.advances?.[k] : undefined)}<b>${CHARACTERS[k].name}</b>
        <div class="xp"><i style="--from:${up?0:within(before)}%;--to:${within(now)}%"></i></div>
        <small>${tr("Level","Cấp")} ${levelAt(now)}${levelAt(now)>=MAX_LEVEL?` (${tr("max","tối đa")})`:""}${state.J.delve?` · ${Math.round((state.J.hp[k]??1)*100)}% ${tr("HP","máu")}`:""}</small>
        ${up?`<br><span class="up">▲ ${tr("Level up!","Lên cấp!")}</span>${[VETERAN,LEGEND].filter(n=>levelAt(before)<n && levelAt(now)>=n).map(n=>`<p class="milestone">✦ ${milestone(n,tr)}</p>`).join("")}`:""}${rank(state,k,tr)}</div>`;
    }).join("")}</div></div>`;
}
// The page after a stage: what was won, what it opened, and the next step right under the thumb.
export function stageResult(state,tr,{next,extra="",foot}) {
  const j=state.J, o=j.over, r=REGIONS[o.id], team=teamOf(j), scene=r.art??r.scene, best=o.win && o.stars>(o.had||0);
  const wants=[[tr("Win the stage","Qua được màn"),true],[tr("Nobody falls","Không ai gục ngã"),o.standing],[tr("Everyone ends above half HP","Cuối màn ai cũng còn trên nửa máu"),o.healthy]];
  const page=`<div class="result-head"><p class="where">${o.daily?tr("Daily challenge","Thử thách ngày"):stageNo(o.id)} · ${tr(...r.name)}${o.tier?` · ${tr(...TIERS[o.tier].name)}`:""}</p>
    <h2>${o.win?tr(...(!r.art && r.title || ["STAGE CLEAR","ĐÃ QUA MÀN"])):tr("The party has to turn back","Cả đội phải quay về")}</h2>
    ${o.win?`<div class="big-stars" role="img" aria-label="${o.stars}/3 ${tr("stars","sao")}">${[1,2,3].map(n=>`<i class="${n<=o.stars?"on":""}" style="--n:${n}">★</i>`).join("")}</div>`:""}</div>`;
  if(!o.win) return `<section class="result lost"><div class="photo" style="background-image:linear-gradient(#0a192640,#0a1926c0),url(${scene})">${o.foe?`<span class="them">${token(o.foe,"100%")}</span>`:""}<div class="team">${team.map(k=>`<span class="down">${token(k,"100%",branchAt(state,k))}</span>`).join("")}</div></div>${page}
    <p>${tr("Nothing is lost. Everyone is back on their feet, and you may try again at once.","Bạn không mất gì cả. Ai cũng khỏe lại rồi và có thể đánh lại ngay.")}</p>${extra}<div class="result-foot">${foot}</div></section>`;
  return `<section class="result won">${page}
    ${triumph(state,team,o.gain,"",`+${o.xp} XP`,tr,o.felled??[])}
    <ul class="wants">${wants.map(([text,yes])=>`<li class="${yes?"yes":""}">${yes?"★":"☆"} ${text}</li>`).join("")}</ul>
    ${o.first?`<p class="goal">${tr("First win here!","Lần đầu qua màn này!")}${next?` ${tr(`${stageNo(next)} ${REGIONS[next].name[0]} is now open.`,`Đã mở ${stageNo(next)} ${REGIONS[next].name[1]}.`)}`:""}</p>`:best?`<p class="goal">${tr("New best result!","Kết quả tốt nhất từ trước tới giờ!")}</p>`:""}
    ${extra}<div class="result-foot">${foot}</div></section>`;
}
export function crossroads(k,tr,again=false,watch=true) {
  const c=CHARACTERS[k];
  return `<section class="crossroads"><div class="hero-art"><img src="${splash(k)}" alt=""></div>
    <h2>${c.name} ${tr("reaches a crossroads","đứng trước ngã rẽ")}</h2>
    <p>${watch?tr("This choice is permanent, so watch both paths before you decide.","Đã chọn thì không đổi lại được, nên bạn cứ xem thử cả hai nhánh rồi hãy quyết định."):tr("This choice is permanent.","Đã chọn thì không đổi lại được.")}</p>
    ${again?`<p class="tip">${tr("Every hero now has two callings of their own, so your earlier pick was set aside. Choose again.","Giờ mỗi nhân vật có hai nhánh riêng, nên lựa chọn cũ đã được gỡ ra. Mời bạn chọn lại.")}</p>`:""}
    <div class="paths">${branchesOf(k,c.cls).map((b,i)=>`<article class="path">${token(k,"92px",i)}<div><b>${tr(...b.name)}</b><i>${b.vow===TRIGGERS[b.trigger]?"":`“${tr(...b.vow)}”`}</i></div><small>${tr(...b.text)}</small>
      <div class="path-acts">${watch?`<button data-act="demo" data-k="${k}" data-i="${i}">▶ ${tr("Watch","Xem thử")}</button>`:""}<button class="primary" data-act="ascend" data-k="${k}" data-i="${i}" aria-label="${tr(`Choose ${b.name[0]}`,`Chọn ${b.name[1]}`)}">${tr("Choose","Chọn")}</button></div></article>`).join("")}</div>
    <button data-act="closedlg">${tr("Think about it","Để nghĩ thêm")}</button></section>`;
}
export function ascended(k,index,tr) {
  const b=branchesOf(k,CHARACTERS[k].cls)[index];
  return `<section class="ascension triumph"><div class="rays"></div>${token(k,"200px",index)}
    <h2>${tr(...b.name)}</h2><p><i>${b.vow===TRIGGERS[b.trigger]?"":`“${tr(...b.vow)}”`}</i></p><p class="rankline">${tr(...b.text)}</p>
    <button class="primary" data-act="closedlg">${tr("Onwards","Tiến lên")}</button></section>`;
}
export const biography=(k,tr)=>chronicles[k]?tr(...chronicles[k].bio):CHARACTERS[k].blurb;
