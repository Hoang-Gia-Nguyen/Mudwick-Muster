// The hero collection: the team of three, everyone who has joined, the relic shelf and the choice of a new hero.
import { CHARACTERS, CLASSES, RELICS, STORIES, UNLOCK_HINT } from "./data.js";
import { MAX_RELICS } from "./content/relics.js";
import { AREAS, TIERS, areaOf, nextFinal, stageNo } from "./engine/areas.js";
import { groups, questRow } from "./board.js";
import { HEROES, offerOf, shelf } from "./engine/collection.js";
import { TEAM, teamOf } from "./engine/squad.js";
import { chronicles } from "./engine/chronicle.js";
import { joinLevel, levelAt, progressAt } from "./engine/levels.js";
import { ADVANCE_LEVEL } from "./content/advance.js";
import { branchAt, ahead, canAdvance, rank } from "./screens.js";
import { bondStrip } from "./bonds-ui.js";
import { techniques } from "./novel.js";
import { relicArt } from "./relic-art.js";
import { splash } from "./ultimate.js";
import { token } from "./stage.js";
import { kw, label } from "./kw.js";
import { forteCard, forteTag } from "./forte-ui.js";

const level=(state,k)=>teamOf(state.J).includes(k) ? levelAt(state.J.xp[k]) : joinLevel(state.J,k);
const figure=(state,k,size)=>token(k,size,branchAt(state,k));
export const offerButton=(state,tr)=>offerOf(state) ? `<button class="todo need offer-call" data-act="offer"><span class="seal">✦</span><span><b>${tr("A new hero wants to join you!","Có tướng mới muốn theo bạn!")}</b><small>${tr("Choose one of three.","Mời bạn chọn 1 trong 3.")}</small></span><span>›</span></button>` : "";

const awayCard=(k,tr)=>`<button class="hero-card" data-act="hero" data-k="${k}">${token(k,"100%").replace("<img ",'<img loading="lazy" ')}<i class="cls">${CLASSES[CHARACTERS[k].cls].glyph}</i><b>${CHARACTERS[k].name}</b>${forteTag(k,tr)}</button>`;
export const waitingAt=(state,area,tier)=>state.eyeing?.area===area && state.eyeing.tier===tier ? state.eyeing.keys.filter(k=>!state.unlocked.includes(k)) : [];
const stageName=(f,tr)=>`${stageNo(f.id)} · ${tr(...areaOf(f.id).name)}${f.tier?` · ${tr(...TIERS[f.tier].name)}`:""}`;
// Everyone still out there: who comes next, the quest being followed, and the rest folded away by guild.
function meetSection(state,view,away,tr) {
  const f=nextFinal(state), next=f?waitingAt(state,f.area,f.tier):[], cls=view.cls ?? "";
  if(cls) return `<h3>${tr("Not met yet","Chưa gặp")} · ${away.length}</h3><div class="hero-grid away">${away.map(k=>awayCard(k,tr)).join("")}</div>`;
  return `<h3>${tr("Heroes to meet","Những người sắp gặp")} · ${away.length}</h3>
    ${next.length?`<div class="meet-next card"><p><b>${tr("Win stage","Thắng màn")} ${stageName(f,tr)}</b><small>${f.left>1?tr(`${f.left} stages to go. Then one of these three joins you, and you choose who.`,`Còn ${f.left} màn nữa. Sau đó bạn được chọn một trong ba người này.`):tr("This is the last stage. Win it and choose one of these three.","Đây là màn cuối rồi. Thắng là bạn được chọn một trong ba người này.")}</small></p>
      <div class="hero-grid">${next.map(k=>awayCard(k,tr).replace('class="hero-card"',`class="hero-card" style="--c:${CLASSES[CHARACTERS[k].cls].color}"`)).join("")}</div><button class="primary" data-act="areas">${tr("Go to the stages","Đến các màn chơi")}</button></div>`:""}
    <p class="tip">${tr("Want someone in particular? Tap them and take their guild quest.","Bạn thích đích danh ai thì chạm vào người đó rồi nhận nhiệm vụ hội của họ.")}</p>
    ${state.petition?questRow(state,tr):""}
    ${away.includes("wick")?`<button class="todo guild-row" data-act="hero" data-k="wick">${token("wick","48px")}<span><b>${CHARACTERS.wick.name}</b><small>${tr(`Held captive in stage ${stageNo("lotus")}`,`Đang bị bắt giữ ở màn ${stageNo("lotus")}`)}</small></span><span>›</span></button>`:""}
    ${groups.map((g,i)=>{ const all=HEROES.filter(k=>STORIES[k]?.guild===g), left=all.filter(k=>away.includes(k)), on=view.met===String(i); if(!left.length) return "";
      return `<button class="todo guild-row" data-act="metguild" data-k="${i}" aria-expanded="${on}"><span><b>${label(g)}</b><small>${tr(`${all.length-left.length} of ${all.length} met`,`Đã gặp ${all.length-left.length}/${all.length} người`)}</small></span><span class="peeks">${left.slice(0,4).map(k=>token(k,"40px")).join("")}</span><span>${on?"⌃":"⌄"}</span></button><div class="hero-grid away" ${on?"":"hidden"}>${left.map(k=>awayCard(k,tr)).join("")}</div>`; }).join("")}`;
}
export function heroesScreen(state,view,tr,t) {
  const j=state.J, team=teamOf(j), cls=view.cls ?? "", owned=HEROES.filter(k=>state.unlocked.includes(k)), relics=shelf(state);
  const list=owned.filter(k=>!cls || CHARACTERS[k].cls===cls).sort((a,b)=>team.includes(b)-team.includes(a) || level(state,b)-level(state,a));
  const away=HEROES.filter(k=>!state.unlocked.includes(k) && (!cls || CHARACTERS[k].cls===cls));
  return `<section class="heroes">
    <div class="heroes-head"><h2>${tr("Your team","Đội hình")}</h2><span>${owned.length}/${HEROES.length} ${tr("heroes","tướng")}</span></div>
    ${offerButton(state,tr)}
    <div class="team-slots">${team.map(k=>`<button class="slot" data-act="hero" data-k="${k}" style="--c:${CLASSES[CHARACTERS[k].cls].color}">${figure(state,k,"104px")}<b>${CHARACTERS[k].name}</b><small>${CLASSES[CHARACTERS[k].cls].glyph} ${label(CHARACTERS[k].cls)}</small>${forteTag(k,tr)}<small>${tr("Level","Cấp")} ${level(state,k)}</small><i class="hpbar"><i style="width:${progressAt(j.xp[k])}%"></i></i>${canAdvance(state,k)?'<em class="rise">♛</em>':""}</button>`).join("")}</div>
    <button class="relic-row" data-act="shelf"><span><b>${tr("Relics","Cổ vật")} ${j.relics.length}/${MAX_RELICS}</b><small>${relics.length?tr(`You own ${relics.length}. Tap to choose which to wear.`,`Bạn đang có ${relics.length} món. Chạm để chọn món mang theo.`):tr("You have not found any yet.","Bạn chưa tìm được món nào.")}</small></span>${j.relics.map(k=>relicArt(k,"40px")).join("")}</button>
    ${bondStrip(state,team,tr)}
    <div class="class-filter" role="group" aria-label="${tr("Class","Nghề")}"><button data-act="herofilter" data-k="" class="${cls?"":"on"}" aria-pressed="${!cls}">${tr("All","Tất cả")}</button>${Object.keys(CLASSES).map(c=>`<button data-act="herofilter" data-k="${c}" class="${cls===c?"on":""}" aria-pressed="${cls===c}" aria-label="${label(c)}" title="${label(c)}">${CLASSES[c].glyph}</button>`).join("")}</div>
    <div class="hero-grid">${list.map(k=>`<button class="hero-card ${team.includes(k)?"in":""}" data-act="hero" data-k="${k}" style="--c:${CLASSES[CHARACTERS[k].cls].color}">${figure(state,k,"100%")}<i class="lv">${level(state,k)}</i><i class="cls">${CLASSES[CHARACTERS[k].cls].glyph}</i>${canAdvance(state,k)?'<em class="rise">♛</em>':""}<b>${CHARACTERS[k].name}</b>${forteTag(k,tr)}</button>`).join("")}</div>
    ${away.length?meetSection(state,view,away,tr):""}
  </section>`;
}
// Everything about one hero, with the buttons that matter at the bottom of the sheet.
export function heroSheet(state,k,tr) {
  const j=state.J, c=CHARACTERS[k], team=teamOf(j), mine=state.unlocked.includes(k), at=team.indexOf(k), story=chronicles[k], stage=state.chronicles?.[k]?.stage??0, told=state.readEndings?.[k]??0, following=j.follow===k;
  const n=level(state,k), away=j.delve||j.encounter, f=nextFinal(state), coming=f && waitingAt(state,f.area,f.tier).includes(k);
  const act=!mine ? `<p class="tip">${UNLOCK_HINT[k] ? `${UNLOCK_HINT[k]}. `:""}${coming?tr(`They are also waiting at the end of stage ${stageName(f,tr)}.`,`Người này cũng đang đợi bạn ở cuối màn ${stageName(f,tr)}.`):tr("You can also meet them by winning the last stage of an area.","Bạn cũng có thể gặp họ khi thắng màn cuối của một khu vực.")}</p>${k==="wick"?"":`<button class="primary" data-act="story" data-k="${k}">${tr("See their guild quest","Xem nhiệm vụ hội")}</button>`}`
    : away ? "" : at>=0 ? `<p class="goal">✓ ${tr("On the team","Đang trong đội")}</p>`
    : team.length<TEAM ? `<button class="primary" data-act="field" data-k="${k}" data-i="${team.length}">${tr("Put on the team","Cho vào đội")}</button>`
    : `<div class="swaps"><p>${tr("Who makes room?","Thay cho ai?")}</p>${team.map((x,i)=>`<button data-act="field" data-k="${k}" data-i="${i}">${token(x,"44px")}<b>${CHARACTERS[x].name}</b></button>`).join("")}</div>`;
  return `<section class="dossier sheet"><div class="profile"><img src="${splash(k,branchAt(state,k))}" alt=""><div><h2>${c.name}</h2>
    <b>${CLASSES[c.cls].glyph} ${label(c.cls)} · ${label(c.role)}${mine?` · ${tr("Level","Cấp")} ${n}`:""}</b>
    <div class="stats"><span>${tr("HP","Máu")} ${c.hp}</span><span>${tr("Power","Sức mạnh")} ${c.power}</span><span>${tr("Speed","Tốc độ")} ${c.speed}</span></div>
    ${mine?rank(state,k,tr):""}${mine && !canAdvance(state,k)?ahead(n,tr):""}</div></div>
    ${techniques(c,tr)}
    <h3>✦ ${tr(...story.title)}</h3><p class="tip">${tr(...story.bio)}</p>
    ${mine && !away?`<p class="story-buttons">${following && stage<4 ? `<button data-act="personal">${tr("Go on with their story","Theo tiếp chuyện riêng")}</button>` : `<button data-act="follow" data-k="${k}">${told?tr("Tell their story again","Kể lại chuyện riêng"):stage?tr("Go on with their story","Theo tiếp chuyện riêng"):tr("Follow their story","Theo chuyện riêng")}</button>`}
      ${[0,1].filter(i=>told&(1<<i)).map(i=>`<button data-act="revisit" data-k="${k}" data-i="${i}">${tr("Ending","Kết cục")} ${i+1}</button>`).join("")}</p>
    <p class="tip">${tr("A finished story leaves its hero with a gift: more ultimate gauge or a shield at the start of every fight.","Theo hết chuyện riêng, tướng đó được một món quà: đầu mỗi trận có thêm điểm tuyệt chiêu hoặc một lớp khiên.")}</p>`:""}
    <div class="sheet-foot">${act}<button data-act="closedlg">${tr("Close","Đóng")}</button></div></section>`;
}
export function relicSheet(state,tr,t) {
  const j=state.J, owned=shelf(state), full=j.relics.length>=MAX_RELICS, list=[...j.relics,...owned.filter(k=>!j.relics.includes(k))];
  return `<section class="shelf"><h2>${tr("Relics","Cổ vật")} <small>${j.relics.length}/${MAX_RELICS}</small></h2>
    <p>${owned.length?tr(`You may wear ${MAX_RELICS} at a time. Changing them is free between stages.`,`Bạn mang được ${MAX_RELICS} món cùng lúc. Ngoài màn chơi thì đổi lúc nào cũng được.`):tr("Chests, iron doors and the boss at the end of an area guard relics.","Cổ vật nằm trong rương, sau cửa sắt và chỗ trùm cuối mỗi khu vực.")}</p>
    ${list.map(k=>{ const on=j.relics.includes(k); return `<button class="opt relic-pick ${on?"worn":""}" data-act="wear" data-k="${k}" aria-pressed="${on}" ${!on && full || j.delve?"disabled":""}>${relicArt(k,"64px")}<span><b>${on?"✓ ":""}${t(RELICS[k].name)}</b><small>${kw(t(RELICS[k].text))}</small></span></button>`; }).join("")}
    <div class="sheet-foot"><button class="primary" data-act="closedlg">${tr("Done","Xong")}</button></div></section>`;
}
// Three heroes ask to join, and the player picks one. Nothing is random any more by the time this is shown.
export function offerSheet(state,pick,tr) {
  const offer=offerOf(state); if(!offer) return "";
  const area=AREAS.find(a=>a.id===offer.area), k=offer.keys.includes(pick)?pick:offer.keys[0], c=CHARACTERS[k];
  return `<section class="offer"><p class="welcome-tag">${tr(...area.name)} · ${tr(...TIERS[offer.tier].name)}</p><h2>${tr("Who joins you?","Ai sẽ theo bạn?")}</h2>
    <div class="offer-row">${offer.keys.map(x=>`<button data-act="offer" data-k="${x}" class="${x===k?"on":""}" aria-pressed="${x===k}" style="--c:${CLASSES[CHARACTERS[x].cls].color}"><img src="${splash(x)}" alt=""><b>${CHARACTERS[x].name}</b><small>${CLASSES[CHARACTERS[x].cls].glyph} ${label(CHARACTERS[x].cls)}</small>${forteTag(x,tr)}</button>`).join("")}</div>
    <p class="tip">${tr(...chronicles[k].bio)}</p>${techniques(c,tr)}
    <p class="tip">${tr("The other two can still turn up later.","Hai người còn lại vẫn có thể xuất hiện sau này.")}</p>
    <div class="sheet-foot"><button class="primary" data-act="takehero" data-k="${k}">${tr(`Welcome ${c.name}`,`Mời ${c.name}`)} · ${tr("Level","Cấp")} ${joinLevel(state.J,k)}</button><button data-act="closedlg">${tr("Decide later","Để sau")}</button></div></section>`;
}
export function joinedSheet(state,k,tr) {
  const c=CHARACTERS[k], team=teamOf(state.J);
  return `<section class="welcome triumph"><div class="rays"></div><div class="welcome-art"><img src="${splash(k)}" alt=""></div><p class="welcome-tag">${tr("New hero","Tướng mới")}</p>
    <h2>${c.name}</h2><p class="rankline">${label(c.cls)} · ${label(c.role)}</p>${forteCard(k,tr)}<div class="brings"><p><b>★ ${c.ult.name}</b>${kw(tr(c.ult.text,c.ult.vi))}</p></div>
    <div class="swaps"><p>${tr("Put them on the team now?","Cho vào đội ngay chứ?")}</p>${team.map((x,i)=>`<button data-act="field" data-k="${k}" data-i="${i}">${token(x,"44px")}<span>${tr("Replace","Thay")} <b>${CHARACTERS[x].name}</b></span></button>`).join("")}</div>
    <p><button data-act="closedlg">${tr("Maybe later","Để sau")}</button></p></section>`;
}
