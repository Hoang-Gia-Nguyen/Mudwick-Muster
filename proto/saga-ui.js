// Main story on screen: banner, front page, conversations, small scenes and the scrapbook.
import { CHARACTERS, FOES, RELICS } from "./data.js";
import { relicArt } from "./relic-art.js";
import { SAGA, AFTERMATH, STANDINS, CLIPPINGS } from "./content/story/saga.js";
import { saga, chapter, meeting, witnesses, boons } from "./engine/saga.js";
import { WORDS } from "./content/vi/words.js";
import { placeNames } from "./town-map.js";
import { REGIONS } from "./engine/regions.js";
import { token } from "./stage.js";
import { actors } from "./novel.js";
import { icon } from "./icons.js";
import { checkOption, checkRule, checkSum } from "./checks-ui.js";
import { fallsLog } from "./falls-ui.js";
import { bondLog } from "./bonds-ui.js";
import { stageLevel, stageNo } from "./engine/areas.js";

export const personFor=(state,who)=>who==="me" || who===state.J?.main && !STANDINS[who] ? state.J.main : who===state.J?.main ? STANDINS[who] : who;
const nameOf=(id,tr)=>CHARACTERS[id]?.name ?? tr(FOES[id].name,WORDS[FOES[id].name]??FOES[id].name);
const fill=(state,text)=>text.replaceAll("{name}",state.J?.main ? CHARACTERS[state.J.main].name : "?");
const roman=["I","II","III"];

// The one thing the main story wants next.
export function sagaGoal(state,tr) {
  const s=saga(state), c=chapter(state), m=meeting(state);
  if(!c) return tr("The front page is yours. Hear your heroes’ own stories and meet the rest of the town.","Trang nhất đã là của bạn. Giờ bạn nghe nốt chuyện riêng của các tướng và làm quen cả trấn nhé.");
  if(s.step===3) return tr("Decide what happens next","Quyết định chuyện tiếp theo");
  if(m) {
    const where=tr(...placeNames[m.place]);
    return m.goal ? `${tr(...m.goal)} · ${where}` : tr(`Talk to ${nameOf(personFor(state,m.who),tr)} · ${where}`,`Gặp ${nameOf(personFor(state,m.who),tr)} · ${where}`);
  }
  if(s.step===1) return `${tr(...c.errand.goal)} · ${Math.min(witnesses(state).length,c.errand.witnesses)}/${c.errand.witnesses}`;
  return `${tr(...c.goal)} · ${stageNo(c.region)} ${tr(...REGIONS[c.region].name)}`;
}
export function sagaBanner(state,tr,{focus=false,level=1,after=""}={}) {
  const s=saga(state), c=chapter(state);
  const steps=[tr("Talk","Hỏi chuyện"),tr("Prepare","Chuẩn bị"),tr("Stage","Vượt màn"),tr("Decide","Quyết định")];
  const weak=c && s.step===2 && !state.J.delve && level<stageLevel(c.region);
  return `<button class="storyline saga ${focus?"focus":""}" data-act="saga">
    <span class="seal">★</span><span><small>${tr("Main story","Cốt truyện chính")} · ${c?tr(`Chapter ${roman[s.at]} of III`,`Chương ${roman[s.at]}/III`):tr("Epilogue","Hậu truyện")}</small>
    <b>${c?tr(...c.title):tr("A town with its own front page","Thị trấn tự viết trang nhất")}</b></span>
    <span>${focus?`<em class="now-tag">${tr("Do this next","Nên làm tiếp")}</em> `:""}${!c && after || sagaGoal(state,tr)} ›${weak?`<small class="hint">${tr(`Suggested level ${stageLevel(c.region)}. The stages before it will get you there.`,`Nên đạt cấp ${stageLevel(c.region)}. Cứ qua dần các màn trước đó là đủ cấp.`)}</small>`:""}</span>
    ${c?`<span class="steps">${steps.map((x,i)=>`<i class="${i<s.step?"done":i===s.step?"now":""}">${i<s.step?"✓ ":""}${x}</i>`).join("")}</span>`:""}</button>`;
}
export function frontPage(state,tr,lead="") {
  const s=saga(state), c=chapter(state);
  const name=lead || tr("LOCAL HERO","NGƯỜI HÙNG ĐỊA PHƯƠNG");
  const [head,sub]=(c?c.front:AFTERMATH[s.picks[2]]).map(x=>tr(...x).replaceAll("{name}",name));
  return `<article class="frontpage"><div class="mast">${tr("The Daily Misfortune","Vận Rủi Hằng Ngày")}</div>
    <div class="dateline"><span>${tr("Tomorrow’s news today","Tin ngày mai, đọc hôm nay")}</span><span>${tr("Issue","Số")} ${1204+state.journeys*7}</span></div>
    <h3>${c?head.toUpperCase():head}</h3><p>${sub}</p></article>`;
}
const settings={library:"library",square:"plaza",newsroom:"press"};
export function sagaScript(state) {
  const s=saga(state), c=chapter(state), m=meeting(state);
  if(!c) return null;
  if(s.step===3) return {lines:c.decision.lines,who:c.decision.who,setting:{marsh:"marsh",regret:"library",press:"press"}[c.region],decision:c.decision.choices};
  return m && {lines:m.lines,who:m.who,setting:settings[m.place]};
}
export function sagaScene(state,at,tr) {
  const script=sagaScript(state), c=chapter(state), s=saga(state);
  const [who,text]=script.lines[at], last=at===script.lines.length-1;
  const other=personFor(state,script.who), speaker=personFor(state,who);
  return `<section class="novel ${script.setting}">
    <div class="scene-heading"><span>★ ${tr("Chapter","Chương")} ${roman[s.at]} · ${tr(...c.title)}</span><button data-act="closedlg" aria-label="${tr("Close","Đóng")}">×</button></div>
    ${actors(state.J.main,other,speaker)}
    <div class="textbox"><div class="speaker"><b>${nameOf(speaker,tr)}</b><small>${at+1} / ${script.lines.length}</small></div>
      <div class="spoken" aria-live="polite">${fill(state,tr(...text))}</div>
      <div class="story-buttons">${at>0?`<button data-act="prevline" aria-label="${tr("Previous","Câu trước")}">‹</button>`:""}
      ${last && script.decision ? script.decision.map((o,i)=>`<button class="decision" data-act="sagapick" data-i="${i}"><b>${tr(...o.label)}</b><small>${tr(...o.boon)}</small></button>`).join("")
        : `<button class="primary" data-act="${last?"sagago":"nextline"}">${last?tr("I am on it","Để tôi lo"):tr("Next","Tiếp")} ›</button>`}</div>
    </div></section>`;
}
// What the decision did, then tomorrow's paper.
export function sagaResult(state,at,index,tr) {
  const o=SAGA[at].decision.choices[index], next=SAGA[at+1];
  return `<section class="turning"><h2>${tr(...o.label)}</h2><p class="end">${tr(...o.end)}</p>
    <p class="goal">★ ${tr(...o.boon)}</p>${frontPage(state,tr,CHARACTERS[state.J.main].name)}
    <p>${next?tr(`Next chapter: ${next.title[0]}`,`Chương tiếp theo: ${next.title[1]}`):tr("The main story is finished. The town and its people are still here.","Cốt truyện chính đã khép lại. Thị trấn và mọi người vẫn ở đây với bạn.")}</p>
    <button class="primary" data-act="closedlg">${tr("Turn the page","Lật trang")}</button></section>`;
}
export const gainText=(got,tr)=>got.map(([kind,value])=>({
  hp:()=>`${value>0?"+":"−"}${Math.round(Math.abs(value)*100)}% ${tr("HP","máu")}`,
  xp:()=>`+${value} XP`, charge:()=>tr("your party moves sooner next fight","trận sau phe mình ra tay sớm hơn"),
  prep:()=>tr("+25 ultimate gauge for everyone in the next fight","trận sau cả đội có sẵn 25 điểm tuyệt chiêu"),
  knock:()=>`${CHARACTERS[value.who].name} −${Math.round(-value.hp*100)}% ${tr("HP","máu")}`,
  lesson:()=>tr(`${CHARACTERS[value.who].name} learns from it: +${value.xp} XP`,`${CHARACTERS[value.who].name} rút kinh nghiệm: +${value.xp} XP`),
  relic:()=>`${relicArt(value,"64px")} ${tr("Relic","Cổ vật")}: ${tr(RELICS[value].name,WORDS[RELICS[value].name])}`,
  clip:()=>`${tr("Old clipping","Mẩu báo cũ")} ${value+1}/${CLIPPINGS.length}`
})[kind]());
export function taleCard(view,act,tr,id="") {
  return `<section class="tale"><h2>${tr(...view.title)}</h2><p>${tr(...view.text)}</p>
    ${view.voices.map(v=>`<p class="voice"><span>${token(v.who,"46px")}</span><span><b>${CHARACTERS[v.who].name}</b> ${tr(...v.line)}</span></p>`).join("")}
    ${view.options.map((x,i)=>x.need ? checkOption(tr(...x.label),x,act,i,tr,"",id) : `<button class="opt" data-act="${act}" data-id="${id}" data-i="${i}" ${x.allowed?"":"disabled"}>${tr(...x.label)}
      <small>${tr("Certain","Chắc chắn")}${x.cls?` · ${tr("only for","lựa chọn riêng của")} ${tr(x.cls,WORDS[x.cls])}`:""}</small></button>`).join("")}${view.options.some(x=>x.need)?checkRule(tr):""}</section>`;
}
export function taleResult(view,result,tr) {
  const clip=result.got.find(g=>g[0]==="clip");
  return `<section class="tale"><h2>${tr(...view.title)}</h2>
    ${result.check?checkSum(result.check,tr):""}<div class="after-roll">
    <p>${tr(...result.text)}</p>${clip?`<blockquote class="clip">${tr(...CLIPPINGS[clip[1]])}</blockquote>`:""}
    <p class="goal">${gainText(result.got,tr).join(" · ")}</p>
    <p><button class="primary" data-act="closedlg">${tr("Carry on","Tiếp tục")}</button></p></div></section>`;
}
export function scrapbook(state,tr) {
  const s=saga(state);
  return `<h3>${tr("The story so far","Câu chuyện tới giờ")}</h3>
    ${s.picks.length?s.picks.map((p,i)=>`<p><b>${roman[i]} · ${tr(...SAGA[i].title)}</b><br>${tr(...SAGA[i].decision.choices[p].end)}</p>`).join(""):`<p class="tip">${tr("Your decisions in the main story appear here.","Các quyết định trong cốt truyện chính sẽ hiện ở đây.")}</p>`}
    ${boons(state).map(b=>`<p class="goal">★ ${tr(...b)}</p>`).join("")}
    <h3>${tr("Clippings","Mẩu báo cũ")} ${s.clips}/${CLIPPINGS.length}</h3>
    ${CLIPPINGS.slice(0,s.clips).map(c=>`<blockquote class="clip">${tr(...c)}</blockquote>`).join("")}
    ${s.clips<CLIPPINGS.length?`<p class="tip">${tr("You find more in meetings in town and on the road.","Bạn sẽ tìm thêm được trong những chuyện ở thị trấn và dọc đường.")}</p>`:""}${bondLog(state,tr)}${fallsLog(state,tr)}`;
}
