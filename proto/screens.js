// Larger pieces of markup shared by main.js: the region map, victory podium and the Advance.
import { CHARACTERS, FOES } from "./data.js";
import { REGIONS } from "./engine/regions.js";
import { beaten, mapOrder, regionOpen } from "./engine/saga.js";
import { TRIGGERS, ADVANCE_LEVEL, branchesOf, branchOf } from "./content/advance.js";
import { token } from "./stage.js";
import { foeName } from "./crawl.js";
import { LAST_WORDS } from "./content/story/lastwords.js";
import { splash } from "./ultimate.js";
import { levelAt, progressAt, MAX_LEVEL, VETERAN, LEGEND, VETERAN_GAUGE, LEGEND_GAUGE, EVEN_FROM, evenMatch, evenLevels } from "./engine/levels.js";
import { DARES, dareLevel, dareUp, nextLand, openDare, sealOf } from "./engine/dares.js";
import { chronicles } from "./engine/chronicle.js";
import { sideTrips } from "./errands-ui.js";

// Foe levels follow the place, or the leader when an even match is on.
export function foesHere(state,level,r,tr,up=evenLevels(state,level,r)) {
  const low=r.foeLevel+1+up, high=r.foeLevel+r.floors+up;
  return tr(`foes level ${low}${high>low?`–${high}`:""}`,`quái cấp ${low}${high>low?`–${high}`:""}`);
}
function pace(state,level,tr) {
  if(state.J.daily || level<EVEN_FROM) return "";
  const on=evenMatch(state,level), pick=(v,name,text)=>`<button class="${on===v?"on":""}" aria-pressed="${on===v}" data-act="even" data-v="${v?1:0}"><b>${name}</b><small>${text}</small></button>`;
  return `<div class="pace" role="group" aria-label="${tr("Foe strength","Sức của quái")}">${pick(false,tr("As written","Quái giữ nguyên cấp"),tr("This is easier for you now, but it gives less XP.","Bạn đánh dễ hơn nhưng nhận được ít XP."))}
    ${pick(true,tr("Even match","Quái ngang sức"),tr("Foes match your levels, relics and Advances. You get far more XP and ★.","Quái mạnh theo cấp, cổ vật và Thăng tiến của đội. Bạn nhận được nhiều XP và ★ hơn hẳn."))}</div>`;
}

// Under a cleared place: harder trips, each with a seal to win.
function dares(state,id,level,tr,wanted=false) {
  const open=openDare(state,id), have=sealOf(state,id);
  if(!open) return "";
  return `<details class="harder" ${wanted?"open":""}><summary>${tr("Harder trips","Thử thách khó hơn")} · ✦ ${have}/${DARES.length}</summary><div class="dares" role="group" aria-label="${tr("Harder trips","Thử thách")}">${DARES.map(d=>`<button data-act="enterdelve" data-region="${id}" data-dare="${d.tier}" class="d${d.tier} ${have>=d.tier?"won":""}" ${d.tier>open?"disabled":""}>
    <b>${have>=d.tier?"✦ ":d.tier>open?"🔒 ":""}${tr(...d.name)}</b><small>${foesHere(state,level,REGIONS[id],tr,dareUp(state,id,d.tier,level)).replace(/^./,c=>c.toUpperCase())}<br>${level<dareLevel(id,d.tier)?tr(`Wait for level ${dareLevel(id,d.tier)}`,`Nên đợi cấp ${dareLevel(id,d.tier)}`)+"<br>":""}+${d.stars} ★</small></button>`).join("")}</div></details>`;
}
const looks={marsh:[new URL("./marsh.webp",import.meta.url).href,"troll"],regret:["media/crypt.webp","librarian"],press:["media/novel/press.webp","editor"],reunion:["media/novel/tavern.webp","crownedLichBishop"]};
export function worldMap(state,level,tr) {
  const retreat=state.J.retreat, order=mapOrder(state,level), next=nextLand(state,level), want=next?.tier && next.level<=level && order.why!=="story" ? next.id : null;
  const reason={paused:tr("↩ Where you left off","↩ Đang đi dở"),story:tr("★ Main story","★ Cốt truyện chính"),new:tr("Not cleared yet","Chưa chinh phục"),fit:tr("Fits your level","Hợp với cấp của bạn")};
  return `<h2>${tr("Where to?","Đi đâu đây?")}</h2>
    <p class="warn">${tr("If your leader falls, the journey ends. Rest stops revive allies and let you retreat.","Nếu đội trưởng gục ngã thì hành trình kết thúc. Tới trạm nghỉ mới gọi được đồng đội dậy hoặc rút lui.")}</p>
    ${pace(state,level,tr)}
    <div class="world mainland">${order.ids.map((id,i)=>{
      const r=REGIONS[id];
      const paused=retreat && (retreat.region??"marsh")===id;
      if(!regionOpen(state,id)) return `<div class="region shut"><span class="view" style="background-image:linear-gradient(#071521a0,#071521e0),url(${looks[id][0]})"></span>
        <span class="say"><b>${tr(...r.name)}</b><small>🔒 ${tr(...r.locked)}</small></span></div>`;
      return `<button class="region ${i?"":"lead"}" data-act="enterdelve" data-region="${id}">
        <span class="view" style="background-image:linear-gradient(transparent 40%,#071521d9),url(${looks[id][0]})">${token(looks[id][1],"88%")}</span>
        <span class="say">${!i?`<span class="new">${reason[order.why]}</span>`:beaten(state,id)?"":`<span class="new">${reason.new}</span>`}
        <b>${tr(...r.name)}</b><small>${tr(...r.text)}</small>
        <small class="facts">${tr(`${r.floors} floors · suggested level ${r.advice}`,`${r.floors} tầng · nên đạt cấp ${r.advice}`)} · ${foesHere(paused?{J:{daily:1}}:state,level,paused?{...r,foeLevel:r.foeLevel+(retreat.up??0)}:r,tr)}${r.bonus?` · +${r.bonus} ★`:""}<br>${tr("Boss","Trùm")}: ${tr(...r.boss)}</small>
        ${level<r.advice?`<small>⚠ ${tr(`Your leader is level ${level}. This will be hard.`,`Đội trưởng mới cấp ${level} nên sẽ rất vất vả.`)}</small>`:""}
        ${paused?`<small>↩ ${tr(`Continue from floor ${retreat.floor}`,`Đi tiếp từ tầng ${retreat.floor}`)}</small>`:""}</span></button>${paused?"":dares(state,id,level,tr,id===want)}`;
    }).join("")}</div>
    ${sideTrips(state,level,tr)}
    ${retreat?`<p class="tip">${tr("Starting a different place abandons the floor you left.","Vào nơi khác sẽ bỏ dở tầng bạn đang đi.")}</p>`:""}
    <p><button data-act="closedlg">${tr("Not yet","Để sau")}</button></p>`;
}

export const sceneArt=Object.fromEntries(Object.entries(looks).map(([id,[src]])=>[id,src]));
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
  return `<div class="triumph ${felled.length?"over-boss":""}"><div class="rays"></div><h2>${title}</h2>${felled.length?felledPicture(felled,tr):""}<p class="gain">${line}</p>
    <div class="podium">${keys.map(k=>{
      const now=state.J.xp[k]??0, before=Math.max(0,now-(typeof gain==="object"?gain[k]??0:gain)), up=levelAt(now)>levelAt(before);
      return `<div>${token(k,"120px",levelAt(now)>=ADVANCE_LEVEL ? state.advances?.[k] : undefined)}<b>${CHARACTERS[k].name}</b>
        <div class="xp"><i style="--from:${up?0:within(before)}%;--to:${within(now)}%"></i></div>
        <small>${tr("Level","Cấp")} ${levelAt(now)}${levelAt(now)>=MAX_LEVEL?` (${tr("max","tối đa")})`:""} · ${Math.round((state.J.hp[k]??1)*100)}% ${tr("HP","máu")}</small>
        ${up?`<br><span class="up">▲ ${tr("Level up!","Lên cấp!")}</span>${[VETERAN,LEGEND].filter(n=>levelAt(before)<n && levelAt(now)>=n).map(n=>`<p class="milestone">✦ ${milestone(n,tr)}</p>`).join("")}`:""}${rank(state,k,tr)}</div>`;
    }).join("")}</div></div>`;
}
// The picture on the last page: the party where it ended, and whoever stood in the way.
export function lastPicture(state,where,foe,tr) {
  const j=state.J, win=j.over.win, r=REGIONS[where]??REGIONS.marsh, scene=r.art??looks[where]?.[0]??looks.marsh[0];
  const them=win ? r.guardian??(j.route==="crypt"?"inspector":"troll") : foe, level=k=>levelAt(j.xp[k]??0);
  const lost=[...new Set([...j.deceased??[],...(j.delve?.fallen??[]).filter(f=>!f.gone).map(f=>f.key)])].filter(k=>k!==j.main && !j.party.includes(k)), team=[j.main,...j.party,...lost], down=k=>!win && k===j.main || lost.includes(k);
  return `<figure class="last-picture ${win?"won":"fell"}"><div class="photo" style="background-image:linear-gradient(#0a192640,transparent 45%,#0a1926a0),url(${scene})">
    ${them?`<span class="them">${token(them,"100%")}</span>`:""}<div class="team">${team.map(k=>`<span class="${down(k)?"down":""}">${token(k,"100%",level(k)>=ADVANCE_LEVEL ? state.advances?.[k] : undefined)}</span>`).join("")}</div></div>
    <figcaption>${team.map(k=>`<span>${k===j.main?"★ ":""}<b>${CHARACTERS[k].name}</b> ${down(k)?tr("fell","gục ngã"):`${tr("level","cấp")} ${level(k)}`}</span>`).join("")}</figcaption></figure>`;
}
export function crossroads(k,tr,again=false) {
  const c=CHARACTERS[k];
  return `<section class="crossroads"><div class="hero-art"><img src="${splash(k)}" alt=""></div>
    <h2>${c.name} ${tr("reaches a crossroads","đứng trước ngã rẽ")}</h2>
    <p>${tr(`${c.name} has reached level 10 and can now choose who to become. The choice is permanent, and it comes back every time they reach level 10. After this they keep levelling, up to 20.`,`${c.name} đã đạt cấp 10 và được chọn con đường của mình. Lựa chọn này là vĩnh viễn và có hiệu lực mỗi lần nhân vật đạt cấp 10. Sau đó nhân vật vẫn lên cấp tiếp, tới cấp 20.`)}</p>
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
