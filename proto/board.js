import { forteCard, forteTag } from "./forte-ui.js";
import { CHARACTERS, STORIES } from "./data.js";
import { scene } from "./engine/stories.js";
import { line, stage } from "./engine/petition.js";
import { token } from "./stage.js";
import { kw, label as word } from "./kw.js";
import { actors, attackText } from "./novel.js";
import { SCENES } from "./content/vi/scenes.js";
import { WORDS } from "./content/vi/words.js";
import { biography, canAdvance } from "./screens.js";
import { teamOf } from "./engine/squad.js";
import { joinLevel } from "./engine/levels.js";
import { splash } from "./ultimate.js";
import { stageNo } from "./engine/areas.js";
import { FULL } from "./engine/scout.js";

export const groups=[...new Set(Object.values(STORIES).map(s=>s.guild))];
const cards=Object.entries(STORIES);

export const places={inn:["Inn","Nhà trọ"],tavern:["Tavern","Quán rượu"],customs:["Customs","Hải quan"],brawl:["Arena","Đấu trường"],ferry:["Ferry","Bến phà"]};
const deeds={
  brawl:["win a fight at the Arena","thắng một trận ở Đấu trường"],
  customs:["finish the Customs encounter","làm xong sự kiện ở Hải quan"],
  boss:["beat the boss of any stage","hạ trùm của một màn bất kỳ"],
  kill:["win a fight in any stage","thắng một trận trong màn bất kỳ"]
};
// Where each task is done, so a button can lead there.
const grounds={brawl:"brawl",customs:"customs",boss:"marsh",kill:"marsh"};
const deedText=(id,tr)=>line(id).goals.map(g=>tr(...deeds[g])).join(tr(" or "," hoặc "));
// The three steps of one hero's quest line, in order.
function steps(id,tr) {
  const l=line(id), name=CHARACTERS[id].name;
  return [
    tr(`Hear ${name} out at the ${places[l.meet][0]}`,`Gặp ${name} ở ${places[l.meet][1]}`),
    tr("Prove yourself: ","Chứng tỏ bản thân: ")+deedText(id,tr),
    tr(`Finish the story at the ${places[l.final][0]}`,`Kết thúc câu chuyện ở ${places[l.final][1]}`)
  ];
}
export function nextStep(state,id,tr) { return steps(id,tr)[stage(state,id)]; }
const stepList=(state,id,tr)=>`<ol class="line">${steps(id,tr).map((text,i)=>{
  const at=stage(state,id);
  return `<li class="${i<at?"done":i===at?"now":""}">${i<at?"✓ ":""}${text}</li>`;
}).join("")}</ol>`;

const row=(act,mark,title,text)=>`<button class="todo" ${act}><span class="seal">${mark}</span><span><b>${title}</b><small>${text}</small></span><span>›</span></button>`;
export const questRow=(state,tr)=>{ const id=state.petition; return row(`data-act="sidequest" data-k="${id}"`,"◆",tr(`Recruit ${CHARACTERS[id].name} · ${stage(state,id)+1}/3`,`Chiêu mộ ${CHARACTERS[id].name} · ${stage(state,id)+1}/3`),nextStep(state,id,tr)); };
// The town's to-do list next to the main quest banner.
export function sideLog(state,tr) {
  const j=state.J, id=state.petition;
  const count=cards.filter(([k])=>state.unlocked.includes(k)).length;
  const risen=teamOf(j).filter(k=>canAdvance(state,k));
  return `<div class="questlog">
    ${risen.length?`<button class="todo need rise" data-act="advance" data-k="${risen[0]}"><span class="seal">♛</span><span><b>${tr(`${CHARACTERS[risen[0]].name} can Advance!`,`${CHARACTERS[risen[0]].name} đã đủ cấp thăng tiến!`)}</b><small>${tr("Choose one of two paths. It is free.","Chọn một trong hai nhánh, không tốn gì.")}${risen.length>1?` ${tr(`${risen.length-1} more waiting.`,`Còn ${risen.length-1} người nữa đang chờ.`)}`:""}</small></span><span>›</span></button>`:""}
    ${id?questRow(state,tr):
      row(`data-act="board"`,"◇",tr("Guild: pick a hero to recruit","Hội: chọn người bạn muốn chiêu mộ"),
        tr(`${count}/${cards.length} unlocked · side quests, optional`,`Đã mở ${count}/${cards.length} · nhiệm vụ phụ, không bắt buộc`))}
  </div>`;
}
// Who would help at the next stage. The dots stand until the rehearsals are done.
export function fitRow(state,fit,tr) {
  const no=stageNo(fit.stage), found=fit.found;
  if(!found) return `<p>${tr(`Looking for someone to help with stage ${no}…`,`Đang tìm người giúp được bạn ở màn ${no}…`)}</p><div class="scout-wait" aria-hidden="true"><i></i><i></i><i></i></div>`;
  const picks=found.picks.slice(0,3);
  if(!picks.length) return `<p>${found.base>=FULL/2?tr(`Your team can already win stage ${no}, so pick whoever you like.`,`Đội của bạn đủ sức qua màn ${no} rồi, nên bạn cứ chọn người mình thích.`):tr(`Nobody would settle stage ${no} alone, so pick whoever you like.`,`Chưa ai một mình giúp bạn qua được màn ${no}, nên bạn cứ chọn người mình thích.`)}</p>`;
  return `<p><b>${tr(`They would help you most at stage ${no}`,`Những người giúp bạn nhiều nhất ở màn ${no}`)}</b></p><div class="fit-row">${picks.map(p=>`<button data-act="story" data-k="${p.key}">${token(p.key,"62px")}<b>${CHARACTERS[p.key].name}</b>${forteTag(p.key,tr)}</button>`).join("")}</div>`;
}
export function board(state, group, tr, fit) {
  const guild=groups[group] ?? groups[0];
  const count=cards.filter(([id])=>state.unlocked.includes(id)).length;
  const list=cards.filter(([,arc])=>arc.guild===guild);
  return `<div class="board">
    <div class="boardhead"><h2>${tr("Guild","Hội")} <small>${count}/${cards.length} ${tr("heroes","tướng")}</small></h2>
    <button data-act="closedlg">${tr("Back to town","Về thị trấn")}</button></div>
    <details class="howto"><summary>${tr("How do I recruit someone?","Chiêu mộ thế nào?")}</summary><p>${tr("Pick someone, meet them, prove yourself, then hear how their story ends. They join your collection for good.","Chọn một người, gặp họ, lập một chiến công rồi nghe hết câu chuyện. Từ đó họ là tướng của bạn mãi mãi.")}
      <small>${tr("You follow one person at a time. If you switch, your progress with the others is kept.","Mỗi lúc bạn chỉ theo một người. Nếu đổi sang người khác, tiến độ cũ vẫn được giữ.")}</small></p></details>
    ${fit?`<div id="fit" aria-live="polite">${fitRow(state,fit,tr)}</div>`:""}
    <div class="guilds">${groups.map((name,i)=>`<button aria-pressed="${guild===name}" data-act="board" data-group="${i}">${word(name)} <small>${cards.filter(([id,arc])=>arc.guild===name && state.unlocked.includes(id)).length}/${cards.filter(([,arc])=>arc.guild===name).length}</small></button>`).join("")}</div>
    ${new Set(list.map(([id])=>line(id).meet)).size===1?`<p class="tip starts">${tr(`These stories start at the ${places[line(list[0][0]).meet][0]}.`,`Các câu chuyện này bắt đầu ở ${places[line(list[0][0]).meet][1]}.`)}</p>`:""}
    <div class="postings">${list.map(([id])=>{
      const hero=CHARACTERS[id], at=stage(state,id), started=state.petitions?.[id] && at<3;
      const mode=started?"doing":state.unlocked.includes(id)?"owned":"locked";
      const label=started?tr(`● Step ${at+1}/3${state.petition===id?" · tracked":""}`,`● Bước ${at+1}/3${state.petition===id?" · đang theo":""}`):
        mode==="owned"?tr("✓ Unlocked","✓ Đã mở khóa"):biography(id,tr);
      return `<button class="${mode}" data-act="story" data-k="${id}">${token(id,"74px")}<span><b>${hero.name}</b><small>${word(hero.cls)}</small>${forteTag(id,tr)}<em>${label}</em></span></button>`;
    }).join("")}</div></div>`;
}

// The moment a hero says yes: who they are, what they bring, and the way into the party.
function welcome(state,id,tr,receipt) {
  const j=state.J, hero=CHARACTERS[id], arc=STORIES[id], events=tr(arc.events,SCENES[id]), picks=state.endings?.[id]??[], team=teamOf(j);
  const count=cards.filter(([k])=>state.unlocked.includes(k)).length;
  const join=team.includes(id) ? "" : `<p>${tr(`They start at level ${joinLevel(j,id)}. Who makes room for them?`,`Tướng này bắt đầu từ cấp ${joinLevel(j,id)}. Bạn cho ai nhường chỗ?`)}</p><div class="swaps">${team.map((k,i)=>`<button data-act="field" data-k="${id}" data-i="${i}">${token(k,"44px")}<span>${tr("Replace","Thay")} <b>${CHARACTERS[k].name}</b></span></button>`).join("")}</div>`;
  return `<section class="welcome triumph"><div class="rays"></div>
    <div class="welcome-art"><img src="${splash(id)}" alt=""></div>
    <p class="welcome-tag">${tr("New hero","Tướng mới")} · ${count}/${cards.length}</p>
    <h2>${hero.name}</h2><p class="rankline">${word(hero.cls)} · ${word(hero.role)}</p>
    <p class="vow">${events.at(-1).choices[picks.at(-1)]?.result??""}</p>
    ${forteCard(id,tr)}<div class="brings"><p><b>★ ${hero.ult.name}</b>${kw(tr(hero.ult.text,hero.ult.vi))}</p>
      <p><b>${tr("Two ways to fight","Hai lối đánh")}</b>${hero.styles.map(s=>s.name).join(" · ")}</p></div>
    ${join}
    <p><button data-act="closedlg">${tr("Maybe later","Để sau")}</button> <button data-act="board">${tr("More quests","Nhiệm vụ khác")}</button></p>
    <details><summary>${tr("How it ended","Câu chuyện đã kết thúc thế nào")}</summary>${events.map((e,i)=>`<p><b>${e.title}</b><br>${e.choices[picks[i]]?.result??""}</p>`).join("")}
      <p class="tip">${tr(receipt.reward,WORDS[receipt.reward]??receipt.reward)} · ${j.watch%2?tr("Night","Đêm"):tr("Day","Ngày")}</p></details></section>`;
}
export function chapter(state,id,tr,receipt) {
  if(receipt?.complete) return welcome(state,id,tr,receipt);
  const j=state.J, hero=CHARACTERS[id], arc=STORIES[id], view=scene(state,id);
  const events=tr(arc.events,SCENES[id]), t=text=>tr(text,WORDS[text]??text);
  const current=state.petitions?.[id]?.picks??[], at=stage(state,id), tracked=state.petition===id;
  const setting=({"Harbour Crew":"quay","Market Guild":"tavern","Royal Academy":"press","Wildwood Circle":"marsh","Palace Guard":"quay"})[arc.guild];
  const info=`<div class="guild-stage ${setting}">${actors(j.main,id,id)}</div>
    <div class="hero-detail"><div><h3>${hero.name} · ${word(hero.cls)}</h3>
    <p class="tip">${biography(id,tr)}</p><details><summary>${word(hero.role)} · ${tr("HP","Máu")} ${hero.hp} · ${tr("Power","Sức mạnh")} ${hero.power} · ${tr("Speed","Tốc độ")} ${hero.speed}</summary>
    ${forteCard(id,tr)}<p>${hero.attack.name} · ${kw(attackText(hero,tr))}</p><p>${hero.skill.name} · ${kw(tr(hero.skill.text.a,hero.skill.vi[0]))}</p>
    <p>${hero.ult.name} · ${kw(tr(hero.ult.text,hero.ult.vi))}</p></details></div></div>`;
  let body;
  if (view) {
    const {title,text,choices}=events[view.step];
    const here=at!==1 && tracked && j.node===(at===0?line(id).meet:line(id).final);
    const prior=view.prior?`<blockquote>${events[view.step-1].choices[current.at(-1)].result}</blockquote>`:"";
    if (!tracked) body=`<h2>${title}</h2>${at===0?`<p>${text}</p>`:""}${stepList(state,id,tr)}
      <div class="sheet-foot"><button class="primary" data-act="accept-petition" data-k="${id}">${current.length?tr("Track this quest","Theo tiếp nhiệm vụ này"):tr("Accept quest","Nhận nhiệm vụ")}</button></div>`;
    else if (here) body=`${prior}<h2>${title}</h2><p>${text}</p>
      ${view.options.map((option,i)=>`<button class="opt" data-act="decide" data-k="${id}" data-step="${view.step}" data-i="${i}">${choices[i].label}<small>${t(option.reward)} · ${tr("1 watch","tốn 1 buổi")}</small></button>`).join("")}${stepList(state,id,tr)}`;
    else body=`${prior}<h2>${tr("Next step","Việc tiếp theo")}</h2>${stepList(state,id,tr)}
      <div class="sheet-foot">${at===1?`<div class="deed-go">${[...new Set(line(id).goals.map(g=>grounds[g]))].map((p,i)=>`<button class="${i?"":"primary"}" data-act="deedgo" data-id="${p}">${tr("Go to the ","Đi tới ")}${tr(...(places[p]??["stages","chỗ chọn màn"]))}</button>`).join("")}</div>`:`<button class="primary" data-act="petition">${tr("Go to the ","Đi tới ")}${tr(...places[at===0?line(id).meet:line(id).final])}</button>`}</div>`;
  } else {
    const join=teamOf(j).includes(id) ? `<p>${tr("On the team","Đang trong đội")}</p>` : `<button class="primary" data-act="hero" data-k="${id}">${tr("Open their page","Xem trang của tướng này")}</button>`;
    body=`<h2>${tr(`✓ ${hero.name} unlocked!`,`✓ Đã mở khóa ${hero.name}!`)}</h2>
      ${current.length<events.length?"":events.map((event,i)=>`<p><b>${event.title}</b><br>${event.choices[current[i]]?.result??""}</p>`).join("")}
      <div class="guilds">${join}<button data-act="accept-petition" data-k="${id}">${tr("Play quest line again","Xem lại nhiệm vụ")}</button></div>`;
  }
  return `<div class="boardhead"><button data-act="board">‹ ${word(arc.guild)}</button><span>${Math.min(at+1,3)}/3</span>
    <button data-act="closedlg">${tr("Town","Thị trấn")}</button></div>
    ${info}${receipt?`<p class="earned" role="status">${t(receipt.reward)} · ${j.watch%2?tr("Night","Đêm"):tr("Day","Ngày")}</p>`:""}${body}`;
}
