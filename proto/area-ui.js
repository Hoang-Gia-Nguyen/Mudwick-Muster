// The area screen: seven stages on a winding road, and everything worth knowing about the chosen one within reach of a thumb.
import { CHARACTERS, FOES } from "./data.js";
import { ERRANDS } from "./content/story/errands.js";
import { AREAS, MAX_STARS, ORDER, TIERS, areaOf, areaOpen, areaStars, bossOf, cleared, extraOf, lawOf, nextStage, stageLevel, stageNo, stageOpen, starsOf, tierOpen } from "./engine/areas.js";
import { REGIONS } from "./engine/regions.js";
import { finished } from "./engine/errands.js";
import { teamOf, topLevel } from "./engine/squad.js";
import { chapter, saga } from "./engine/saga.js";
import { TRAITS } from "./content/traits.js";
import { LAWS } from "./content/laws.js";
import { kw } from "./kw.js";
import { token } from "./stage.js";
import { foeName } from "./crawl.js";
import { icon } from "./icons.js";
import { waitingAt } from "./heroes-ui.js";

export const sceneFor=id=>REGIONS[id]?.art ?? REGIONS[id]?.scene ?? REGIONS.marsh.scene;
export const placeName=(id,tr)=>tr(...REGIONS[id].name);
// Where the player should be looking when the screen opens: the next stage to beat.
export function focusOf(state) {
  const next=nextStage(state) ?? {id:ORDER[0],tier:0};
  return {area:areaOf(next.id).id,stage:next.id,tier:next.tier};
}
// Bottom to top, so the road starts near the thumb and the area's own boss waits at the far end.
const ROAD=[[17,83],[47,77],[80,69],[63,49],[40,44],[51,20],[82,22]];
const stars=(n,tr)=>`<span class="stars" role="img" aria-label="${n}/${MAX_STARS} ${tr("stars","sao")}">${"★".repeat(n)}<i>${"★".repeat(MAX_STARS-n)}</i></span>`;
const lead=(id,tier)=>bossOf(id,tier,i=>i*5+id.length).foes[0];

export function areaScreen(state,view,tr,{daily}={}) {
  const area=AREAS.find(a=>a.id===view.area), tier=view.tier, at=view.stage, goal=chapter(state), want=saga(state).step===2 ? goal?.region : null;
  const errand=ERRANDS.find(e=>e.id===area.errand), told=finished(state,errand), road=ROAD.map(p=>p.join(" ")).join(" L");
  const tiers=TIERS.map((t,i)=>({...t,i,open:tierOpen(state,area,i)}));
  return `<section class="areas">
    <div class="area-chips" role="group" aria-label="${tr("Areas","Khu vực")}">${AREAS.map((a,i)=>{ const open=areaOpen(state,a), n=areaStars(state,a,tier);
      return `<button data-act="area" data-k="${a.id}" class="${a===area?"on":""}" aria-pressed="${a===area}" ${open?"":"disabled"}><b>${open?"":"🔒 "}${i+1}. ${tr(...a.name)}</b><small>${open?`★ ${n}/${a.stages.length*MAX_STARS}`:tr("Locked","Chưa mở")}</small></button>`; }).join("")}</div>
    <div class="area-map" style="--scene:url(${new URL(sceneFor(at),document.baseURI).href})">
      ${tiers[1].open?`<div class="tiers" role="group" aria-label="${tr("Difficulty","Độ khó")}">${tiers.map(t=>`<button data-act="tier" data-i="${t.i}" class="${t.i===tier?"on":""}" aria-pressed="${t.i===tier}" ${t.open?"":"disabled"}>${t.open?"":"🔒 "}${tr(...t.name)}</button>`).join("")}</div>`:""}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${road}"/></svg>
      ${area.stages.map((id,i)=>{ const open=stageOpen(state,id,tier), n=starsOf(state,id,tier), next=open && !n, [x,y]=ROAD[i];
        return `<button class="stage-node ${id===at?"on":""} ${open?"":"shut"} ${next?"next":""} ${i===6?"final":""}" data-act="pickstage" data-k="${id}" style="left:${x}%;top:${y}%" aria-pressed="${id===at}" aria-label="${stageNo(id)}. ${placeName(id,tr)}${open?"":". "+tr("Locked","Chưa mở")}">
          <span class="disc">${open?token(lead(id,tier),"100%"):icon("lock")}</span>${want===id?'<i class="story-mark">★</i>':""}<b>${stageNo(id)}</b>${n?stars(n,tr):""}</button>`; }).join("")}
    </div>
    ${stagePanel(state,at,tier,tr)}
    <details class="card area-story"><summary>${token(errand.patron,"40px")}<span><b>${tr(...errand.title)}</b><small>${CHARACTERS[errand.patron].name} · ${area.stages.slice(0,6).filter(id=>cleared(state,id)).length}/6</small></span></summary>
      <p>${tr(...errand.why)}</p><p class="goal">${told?"★":"☆"} ${told?"":tr("Finish the first six stages: ","Xong sáu màn đầu: ")}${tr(...errand.gain)}</p>${told?`<button data-act="errandend" data-k="${errand.id}">${tr("Read how it ended","Đọc đoạn kết")}</button>`:""}</details>
    ${daily?`<button class="todo daily" data-act="daily"><span class="seal">☼</span><span><b>${tr("Daily challenge","Thử thách ngày")}</b><small>${daily}</small></span><span>›</span></button>`:""}
  </section>`;
}
function stagePanel(state,id,tier,tr) {
  const law=LAWS[lawOf(id,tier)], r=REGIONS[id], open=stageOpen(state,id,tier), boss=bossOf(id,tier,i=>i*5+id.length), n=starsOf(state,id,tier), level=stageLevel(id,tier), mine=topLevel(state.J);
  const site=ERRANDS.flatMap(e=>Object.entries(e.sites)).find(([k])=>k===id)?.[1], extra=extraOf(state,id,tier), final=areaOf(id).final===id, faces=final && !n ? waitingAt(state,areaOf(id).id,tier) : [];
  const prizes=[!n && final && tr("one of three new heroes","chọn 1 trong 3 tướng mới"),!n && final && tr("a relic","một cổ vật"),(extra==="chest"||extra==="vault") && tr("a relic on the way","một cổ vật dọc đường"),extra==="event" && tr("a meeting on the road","một chuyện dọc đường")].filter(Boolean);
  return `<section class="stage-panel card" aria-live="polite">
    <div class="stage-title"><h2><small>${stageNo(id)}</small> ${placeName(id,tr)}</h2>${n?stars(n,tr):""}</div>
    <div class="stage-facts"><span class="boss-chip">${boss.foes.map(k=>token(k,"38px")).join("")}<span><b><small>${tr("Boss","Trùm")}</small> ${r.invited?tr("Different guests each time","Mỗi lần một nhóm khác"):foeName(boss.foes[0],tr)}</b>${boss.trait?`<em>${TRAITS[boss.trait].mark} ${tr(...TRAITS[boss.trait].name)}</em>`:""}</span></span>
      <span class="${mine<level?"hard":""}"><b><small>${tr("Suggested level","Nên đạt cấp")}</small> ${level}</b><em>${tr(`Yours is ${mine}`,`Bạn đang cấp ${mine}`)}</em></span></div>
    ${law?`<p class="law"><b class="law-name">${law.mark} ${tr("Law here","Luật ở đây")}: ${tr(...law.name)}.</b> ${kw(tr(...law.text))}</p>`:""}
    <p class="ask">${tr(...(site?(cleared(state,id)?site.done:site.ask):r.text))}</p>
    ${prizes.length?`<p class="prizes">✦ ${tr("First win","Thắng lần đầu")}: ${prizes.join(", ")}.</p>${faces.length?`<div class="faces">${faces.map(k=>`<button data-act="hero" data-k="${k}">${token(k,"44px")}<b>${CHARACTERS[k].name}</b></button>`).join("")}</div>`:""}`:""}
    <div class="go-row"><button class="lineup" data-act="scout" data-k="${id}" aria-label="${tr("Change the team","Đổi đội hình")}">${teamOf(state.J).map(k=>token(k,"38px")).join("")}<small>${tr("Change","Đổi")}</small></button>
      <button class="primary" data-act="enterstage" data-k="${id}" ${open?"":"disabled"}>${open?tr("Enter the stage","Vào màn"):tr("Clear the stage before it first","Hãy qua màn trước đã")}</button></div>
  </section>`;
}
