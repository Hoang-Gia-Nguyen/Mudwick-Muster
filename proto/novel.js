import { CHARACTERS, KEYWORDS, STATUS, TRAITS } from "./data.js";
import { chronicles, places } from "./engine/chronicle.js";
import { token } from "./stage.js";
import { kw, label } from "./kw.js";
import { forteCard } from "./forte-ui.js";

export function attackText(c,tr) {
  const rider=c.attack.rider?.status, far=c.attack.max??3;
  const [en,vi]=({
    touch:["Hits one foe on the next tile","Đánh một địch ở ô sát bên"],
    arc:["Shoots over everyone at one foe 2 to 4 tiles away","Bắn qua đầu mọi người vào một địch cách 2–4 ô"],
    line:["Shoots along the row and hits the first foe within 3 tiles","Bắn dọc theo hàng, trúng địch đầu tiên trong 3 ô"],
    pole:["Thrusts straight ahead and hits the first foe within 2 tiles","Đâm thẳng tới trước, trúng địch đầu tiên trong 2 ô"],
    sweep:["Hits every foe in the column right ahead","Quét trúng mọi địch ở cột ngay trước mặt"],
    burst:[`Hits a foe within ${far} tiles and everyone beside it`,`Đánh một địch trong ${far} ô và lan sang những kẻ đứng cạnh`]
  })[c.attack.shape];
  const more=rider ? [` and causes [[${STATUS[rider].name}]]`,` và gây [[${STATUS[rider].name}]]`] : c.attack.push ? [" and pushes the foe back one tile"," và đẩy lùi một ô"] : ["",""];
  return tr(en+more[0]+".",vi+more[1]+".");
}
// With `style` given, the two ways to use the skill become a choice and that one is on.
export function techniques(c,tr,style) {
  const trait=TRAITS[c.cls];
  const id=Object.keys(CHARACTERS).find(k=>CHARACTERS[k]===c);
  return `${forteCard(id,tr)}<div class="moves">
    <p><b>${tr("Class","Nghề")} · ${label(c.cls)} · ${label(trait)}</b>${tr(KEYWORDS[trait].en,KEYWORDS[trait].vi)}</p>
    <p><b>${tr("Attack","Đánh thường")} · ${c.attack.name}</b>${kw(attackText(c,tr))}</p>
    <p><b>${tr("Skill","Kỹ năng")} · ${c.skill.name} · ${c.skill.cd} ${tr("turns","lượt")}</b>
    ${style!==undefined?`<span class="ways" role="group" aria-label="${tr("Fighting style","Lối đánh")}">${c.styles.map((s,i)=>`<button data-act="way" data-k="${id}" data-i="${i}" aria-pressed="${i===style}"><b>${i===style?"✓ ":""}${s.name}</b><small>${kw(tr(c.skill.text[s.variant],c.skill.vi[i]))}</small></button>`).join("")}</span>`:c.styles.map((s,i)=>`<span><em>${s.name}</em> · ${kw(tr(c.skill.text[s.variant],c.skill.vi[i]))}</span>`).join("")}</p>
    <p><b>${tr("Ultimate","Tuyệt chiêu")} · ${c.ult.name}</b>${kw(tr(c.ult.text,c.ult.vi))}</p>
  </div>`;
}

export function tracker(j,tr) {
  const q=j.personal;
  if(!q)return "";
  const story=chronicles[j.follow], person=CHARACTERS[story.witness].name;
  const goal=[
    tr(`Meet ${person} · ${tr(...places[story.place])}`,`Gặp ${person} · ${tr(...places[story.place])}`),
    tr("Look for the ✦ in any stage","Tìm dấu ✦ trong một màn bất kỳ"),
    tr("Examine the clue and decide","Xem manh mối và lựa chọn"),
    tr("Beat the boss of a stage","Hạ trùm của một màn"),
    tr("Read the ending","Đọc kết cục")
  ][q.stage];
  const steps=[tr("Meet","Gặp"),tr("Search","Tìm"),tr("Decide","Chọn"),tr("Boss","Trùm"),tr("Ending","Kết")];
  return `<button class="storyline" data-act="personal">
    <span class="seal">✦</span><span><small>${tr(`${CHARACTERS[j.follow].name}’s story`,`Chuyện của ${CHARACTERS[j.follow].name}`)} · ${q.stage+1}/5</small>
    <b>${tr(...story.title)}</b></span><span>${tr("Next","Việc tiếp theo")}: ${goal} ›</span>
    <span class="steps">${steps.map((s,i)=>`<i class="${i<q.stage?"done":i===q.stage?"now":""}">${i<q.stage?"✓ ":""}${s}</i>`).join("")}</span></button>`;
}

const boon=(i,name,tr)=>i===0?tr(`${name} starts every fight with 25 more ultimate gauge.`,`Đầu mỗi trận, ${name} có thêm 25 điểm tuyệt chiêu.`):tr(`${name} starts every fight with a shield.`,`Đầu mỗi trận, ${name} có sẵn một lớp khiên.`);
export function lines(id,stage,tr,choice){
  const c=chronicles[id], w=c.witness;
  const first=[id,tr(...c.motive)], secret=[id,tr(...c.secret)];
  if(stage===0)return [first,[w,tr(...c.question)],secret,
    [w,tr("Look for a ✦ on the road in the next stage you enter. That is where it will be.","Màn tới, bạn để ý dấu ✦ trên đường đi. Thứ cần tìm nằm ở đó.")]];
  if(stage===1)return [first,[w,tr("Enter any stage and walk to the ✦. That is where you will find it.","Bạn vào một màn bất kỳ rồi đi tới dấu ✦. Thứ cần tìm nằm ở đó.")]];
  if(stage===2)return [[id,tr(...c.clue)],[w,tr("Now that you know, what will you do?","Biết chuyện rồi, bạn định làm gì?")]];
  const path=c.choices[choice];
  if(stage===3)return [[id,tr(...path.label)+"."],[w,tr("Then there is only the boss of this stage left.","Vậy giờ chỉ còn con trùm của màn này thôi.")]];
  return [first,[id,tr(...c.clue)],[id,tr(...path.ending)]];
}

export function actors(left,right,speaker){
  return `<div class="cast">${[left,right].filter((k,i)=>i===0||k!==left).map((k,i)=>`<div class="actor ${i?"right":"left"} ${speaker===k?"speaking":""}">${token(k)}</div>`).join("")}</div>`;
}

export function visualNovel(id,stage,line,tr,choice) {
  const arc=chronicles[id], script=lines(id,stage,tr,choice);
  const [speaker,text]=script[line], last=line===script.length-1;
  const setting=stage>=4?"press":stage>=2?"marsh":({inn:"tavern",tavern:"tavern",library:"library",square:"plaza",newsroom:"press"})[arc.place]??"quay";
  const decisions=last && stage===2;
  const action=last?(stage===0?"accept":"closedlg"):"nextline";
  const label=last?(stage===0?tr("Follow the lead","Theo dấu manh mối"):tr("Close","Đóng")):tr("Next","Tiếp");
  return `<section class="novel ${setting}">
    <div class="scene-heading"><span>✦ ${tr(...arc.title)}</span><button data-act="closedlg" aria-label="${tr("Close","Đóng")}">×</button></div>
    ${actors(id,arc.witness,speaker)}
    <div class="textbox">
      <div class="speaker"><b>${CHARACTERS[speaker].name}</b><small>${line+1} / ${script.length}</small></div>
      <div class="spoken" aria-live="polite">${text}</div>
      ${stage===3 && last?`<small class="boon">✦ ${boon(choice,CHARACTERS[id].name,tr)}</small>`:""}
      <div class="story-buttons">
      ${line>0?`<button data-act="prevline" aria-label="${tr("Previous","Câu trước")}">‹</button>`:""}
      ${decisions?arc.choices.map((branch,i)=>`<button class="decision" data-act="branch" data-i="${i}"><b>${tr(...branch.label)}</b><small>${boon(i,CHARACTERS[id].name,tr)}</small></button>`).join(""):`<button class="primary" data-act="${action}">${label} ›</button>`}</div>
    </div></section>`;
}
