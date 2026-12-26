// Side expeditions on the region map, the letter after each one, the five endings and the beast book.
import { evenLevels } from "./engine/levels.js";
import { CHARACTERS, FOES } from "./data.js";
import { BESTIARY } from "./content/bestiary.js";
import { EXPEDITIONS } from "./content/expeditions.js";
import { ERRANDS } from "./content/story/errands.js";
import { NOTES } from "./content/story/beasts.js";
import { beasts, clearedSite, doneSites, errandOf, finished } from "./engine/errands.js";
import { token } from "./stage.js";
import { actors } from "./novel.js";

const PAGE=20, total=Object.keys(EXPEDITIONS).length;
const met=state=>Object.keys(beasts(state)).length;
// Pictures inside a folded list wait until it is opened: thirty trips are a hundred foes.
const later=html=>html.replace("<img ","<img loading=\"lazy\" ");
const voice=(who,text)=>`<p class="voice"><span>${token(who,"46px")}</span><span><b>${CHARACTERS[who].name}</b> ${text}</span></p>`;
const bookButton=(state,tr,set=0)=>`<button class="small" data-act="beasts" data-i="${set}">${tr("Beast book","Sổ quái vật")} ${met(state)}/${BESTIARY.length}</button>`;
const endingButton=(errand,tr)=>`<button class="primary" data-act="errandend" data-k="${errand.id}">${tr("Read how it ended","Đọc đoạn kết")}</button>`;

export function sideTrips(state,level,tr) {
  if(state.J.daily) return "";
  const paused=state.J.retreat?.region, seen=beasts(state);
  const open=errandOf(paused) ?? ERRANDS.find(e=>!finished(state,e));
  return `<details class="side-trips" ${errandOf(paused)?"open":""}>
    <summary>${tr("Side expeditions","Thám hiểm phụ")} · ${ERRANDS.reduce((n,e)=>n+doneSites(state,e).length,0)}/${total}</summary>
    <p>${tr("Five people need a hand, six places each. Each place is a single floor. Once you beat its boss and walk out, the journey ends.","Năm người đang cần giúp, mỗi người sáu nơi. Mỗi nơi chỉ có một tầng. Hạ trùm rồi đi ra là hành trình kết thúc.")}</p>
    <p>${bookButton(state,tr)}</p>
    ${ERRANDS.map(e=>{
      const done=doneSites(state,e).length, all=Object.keys(e.sites).length;
      return `<details class="errand" ${e===open?"open":""}><summary>${token(e.patron,"54px")}<span><b>${done===all?"✓ ":""}${tr(...e.title)}</b><small>${CHARACTERS[e.patron].name} · ${done}/${all}</small></span></summary>
        <p>${tr(...e.why)}</p><p class="goal">${done===all?"★":"☆"} ${done===all?"":`${tr("Finish all six","Xong cả sáu nơi")}: `}${tr(...e.gain)}</p>${done===all?`<p>${endingButton(e,tr)}</p>`:""}
        <div class="world">${Object.entries(e.sites).map(([id,site])=>{
          const r=EXPEDITIONS[id], clear=clearedSite(state,id);
          return `<button class="region" data-act="enterdelve" data-region="${id}">
            <span class="view" style="background-image:url(${r.art})">${later(token(r.guardian,"80%"))}</span>
            <span class="say"><b>${clear?"✓ ":""}${tr(...r.name)}</b><small>${tr(...(clear?site.done:site.ask))}</small>
            <span class="locals" aria-hidden="true">${r.monsters[1].map(k=>`<i class="${seen[k]?"":"unmet"}">${later(token(k,"38px"))}</i>`).join("")}</span>
            <small class="facts">${tr("Suggested level","Nên đạt cấp")} ${r.advice} · ${tr("foes level","quái cấp")} ${r.foeLevel+1+(paused===id ? state.J.retreat.up??0 : evenLevels(state,level,r))} · ${tr("Boss","Trùm")}: ${tr(...r.boss)}</small>
            ${level<r.advice?`<small>⚠ ${tr(`Your leader is level ${level}. This will be hard.`,`Đội trưởng mới cấp ${level} nên sẽ rất vất vả.`)}</small>`:""}
            ${paused===id?`<small>↩ ${tr("Continue","Đi tiếp")}</small>`:""}</span></button>`;}).join("")}</div></details>`;}).join("")}</details>`;
}

// On the last page of a won side expedition.
export function errandLetter(state,tr) {
  const j=state.J, e=j.over?.win && !j.daily && errandOf(j.route); if(!e) return "";
  const done=doneSites(state,e).length, all=Object.keys(e.sites).length;
  return `<div class="finale"><h3>✉ ${tr(...e.title)} · ${done}/${all}</h3>${voice(e.patron,tr(...e.sites[j.route].done))}
    ${done===all?`<p class="goal">★ ${tr(...e.gain)}</p>${endingButton(e,tr)}`:""}</div>`;
}
export function errandScene(state,id,at,tr) {
  const e=ERRANDS.find(x=>x.id===id), [who,...text]=e.end[at], last=at===e.end.length-1;
  // The leader may be the person who asked for help. Then a friend asks the question.
  const me=state.J.main===e.patron ? "reginald" : state.J.main, speaker=who==="me" ? me : who;
  const place=EXPEDITIONS[Object.keys(e.sites).at(-1)].art;
  return `<section class="novel" style="--scene:url(${new URL(place,document.baseURI).href})">
    <div class="scene-heading"><span>✉ ${tr(...e.title)}</span><button data-act="closedlg" aria-label="${tr("Close","Đóng")}">×</button></div>
    ${actors(me,e.patron,speaker)}
    <div class="textbox"><div class="speaker"><b>${CHARACTERS[speaker].name}</b><small>${at+1} / ${e.end.length}</small></div>
      <div class="spoken" aria-live="polite">${tr(...text)}</div>
      ${last?`<p class="goal">★ ${tr(...e.gain)}</p>`:""}
      <div class="story-buttons">${at>0?`<button data-act="prevline" aria-label="${tr("Previous","Câu trước")}">‹</button>`:""}
      ${last?`<button class="primary" data-act="closedlg">${tr("Close","Đóng")}</button>`:`<button class="primary" data-act="nextline">${tr("Next","Tiếp")} ›</button>`}</div>
    </div></section>`;
}
export const errandLines=id=>ERRANDS.find(e=>e.id===id)?.end ?? [];

const nameOf=(key,tr)=>{const [,en,vi]=BESTIARY.find(b=>b[0]===key); return tr(en,vi);};
// After a win: pages that were just filled in.
export const newPages=(keys,tr)=>keys?.length ? `<div class="new-pages"><b>${tr("New in the beast book","Trang mới trong Sổ quái vật")}</b>${keys.map(k=>`<p>${token(k,"58px")}<span><b>${nameOf(k,tr)}</b> ${tr(...NOTES[k])}</span></p>`).join("")}</div>` : "";
const skillNote=(key,tr)=>{ const {skill,ult}=FOES[key], move=skill ?? ult, bare=text=>text.replace(/\[\[|\]\]/g,"");
  return `<p class="knack"><b>${skill?tr("Skill","Kỹ năng"):tr("Ultimate","Tuyệt chiêu")} · ${move.name}</b><br>${bare(tr(move.text.a ?? move.text,skill?move.vi[0]:move.vi))}</p>`; };
export function beastBook(state,set,pick,tr) {
  const seen=beasts(state), list=BESTIARY.slice(set*PAGE,set*PAGE+PAGE).map(b=>b[0]);
  const key=list.includes(pick) && seen[pick] ? pick : list.find(k=>seen[k]);
  const known=i=>BESTIARY.slice(i*PAGE,i*PAGE+PAGE).filter(b=>seen[b[0]]).length;
  return `<section class="beastbook"><h2>${tr("Beast book","Sổ quái vật")} <small>${met(state)}/${BESTIARY.length}</small></h2>
    <div class="shelves">${ERRANDS.map((e,i)=>`<button class="${i===set?"on":""}" aria-pressed="${i===set}" data-act="beasts" data-i="${i}">${token(e.patron,"44px")}<small>${known(i)}/${PAGE}</small></button>`).join("")}</div>
    <div class="beast-page" aria-live="polite">${key?`${token(key,"128px")}<div><h3>${nameOf(key,tr)}</h3><p>${tr(...NOTES[key])}</p>${skillNote(key,tr)}<small>${tr(`Beaten ${seen[key]} time${seen[key]>1?"s":""} · notes by ${CHARACTERS[ERRANDS[set].patron].name}`,`Đã hạ ${seen[key]} lần · ${CHARACTERS[ERRANDS[set].patron].name} ghi chép`)}</small></div>`
      :`<p>${tr(`Nothing here yet. These creatures live in the places ${CHARACTERS[ERRANDS[set].patron].name} wants you to visit. Open the gate and look under Side expeditions.`,`Chưa có trang nào. Đám quái này sống ở những nơi ${CHARACTERS[ERRANDS[set].patron].name} nhờ bạn tới. Ra cổng và mở mục Thám hiểm phụ nhé.`)}</p>`}</div>
    <div class="beasts">${list.map(k=>seen[k]?`<button class="${k===key?"on":""}" data-act="beasts" data-i="${set}" data-k="${k}" aria-label="${nameOf(k,tr)}">${token(k,"64px")}</button>`
      :`<span class="unmet" role="img" aria-label="${tr("Not met yet","Chưa gặp")}">${token(k,"64px")}</span>`).join("")}</div>
    <p><button class="primary" data-act="closedlg">${tr("Close","Đóng")}</button></p></section>`;
}
export const beastLink=(state,tr)=>`<p>${bookButton(state,tr)}</p>`;
