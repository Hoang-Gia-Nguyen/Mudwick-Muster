// The letter after each stage, the five endings and the beast book.
import { CHARACTERS, FOES } from "./data.js";
import { BESTIARY } from "./content/bestiary.js";
import { ERRANDS } from "./content/story/errands.js";
import { NOTES } from "./content/story/beasts.js";
import { REGIONS } from "./engine/regions.js";
import { beasts, doneSites, errandOf } from "./engine/errands.js";
import { token } from "./stage.js";
import { actors } from "./novel.js";

const PAGE=20;
const met=state=>Object.keys(beasts(state)).length;
const voice=(who,text)=>`<p class="voice"><span>${token(who,"46px")}</span><span><b>${CHARACTERS[who].name}</b> ${text}</span></p>`;
const bookButton=(state,tr,set=0)=>`<button class="small" data-act="beasts" data-i="${set}">${tr("Beast book","Sổ quái vật")} ${met(state)}/${BESTIARY.length}</button>`;
const endingButton=(errand,tr)=>`<button class="primary" data-act="errandend" data-k="${errand.id}">${tr("Read how it ended","Đọc đoạn kết")}</button>`;

// On the last page of a won stage.
export function errandLetter(state,tr) {
  const j=state.J, e=j.over?.win && errandOf(j.over.id); if(!e) return "";
  const done=doneSites(state,e).length, all=Object.keys(e.sites).length;
  return `<div class="finale"><h3>✉ ${tr(...e.title)} · ${done}/${all}</h3>${voice(e.patron,tr(...e.sites[j.over.id].done))}
    ${done===all?`<p class="goal">★ ${tr(...e.gain)}</p>${endingButton(e,tr)}`:""}</div>`;
}
export function errandScene(state,id,at,tr) {
  const e=ERRANDS.find(x=>x.id===id), [who,...text]=e.end[at], last=at===e.end.length-1;
  // The first hero may be the person who asked for help. Then a friend asks the question.
  const me=state.J.main===e.patron ? "reginald" : state.J.main, speaker=who==="me" ? me : who;
  const place=REGIONS[Object.keys(e.sites).at(-1)].art;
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
      :`<p>${tr(`Nothing here yet. These creatures live in the places ${CHARACTERS[ERRANDS[set].patron].name} wants you to visit. They are the first six stages of an area.`,`Chưa có trang nào. Đám quái này sống ở những nơi ${CHARACTERS[ERRANDS[set].patron].name} nhờ bạn tới. Đó là sáu màn đầu của một khu vực.`)}</p>`}</div>
    <div class="beasts">${list.map(k=>seen[k]?`<button class="${k===key?"on":""}" data-act="beasts" data-i="${set}" data-k="${k}" aria-label="${nameOf(k,tr)}">${token(k,"64px")}</button>`
      :`<span class="unmet" role="img" aria-label="${tr("Not met yet","Chưa gặp")}">${token(k,"64px")}</span>`).join("")}</div>
    <p><button class="primary" data-act="closedlg">${tr("Close","Đóng")}</button></p></section>`;
}
export const beastLink=(state,tr)=>`<p>${bookButton(state,tr)}</p>`;
