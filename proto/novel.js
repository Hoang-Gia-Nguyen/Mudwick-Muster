import { CHARACTERS, KEYWORDS, STATUS, TRAITS } from "./data.js";
import { chronicles, places, sites, trace } from "./engine/chronicle.js";
import { token } from "./stage.js";
import { splash } from "./ultimate.js";
import { kw, label } from "./kw.js";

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
function techniques(c,tr) {
  const trait=TRAITS[c.cls];
  return `<div class="moves">
    <p><b>${tr("Class","Nghề")} · ${label(c.cls)} · ${label(trait)}</b>${tr(KEYWORDS[trait].en,KEYWORDS[trait].vi)}</p>
    <p><b>${tr("Attack","Đánh thường")} · ${c.attack.name}</b>${kw(attackText(c,tr))}</p>
    <p><b>${tr("Skill","Kỹ năng")} · ${c.skill.name} · ${c.skill.cd} ${tr("turns","lượt")}</b>
    ${c.styles.map((s,i)=>`<span><em>${s.name}</em> · ${kw(tr(c.skill.text[s.variant],c.skill.vi[i]))}</span>`).join("")}</p>
    <p><b>${tr("Ultimate","Tuyệt chiêu")} · ${c.ult.name}</b>${kw(tr(c.ult.text,c.ult.vi))}</p>
  </div>`;
}

export function dossier(id,tr){
  const c=CHARACTERS[id], story=chronicles[id];
  return `<section class="dossier">
    <div class="profile"><img src="${splash(id)}" alt=""><div><h2>${c.name}</h2>
    <b>${label(c.cls)} · ${label(c.role)}</b>
    <div class="stats"><span>${tr("HP","Máu")} ${c.hp}</span><span>${tr("Power","Sức mạnh")} ${c.power}</span><span>${tr("Speed","Tốc độ")} ${c.speed}</span></div></div></div>
    <h3>${tr("Their story","Câu chuyện riêng")} · ${tr(...story.title)}</h3>
    <p class="tip">${tr(...story.bio)}</p><blockquote>“${tr(...story.motive)}”</blockquote>
    ${techniques(c,tr)}
    <div class="story-buttons"><button data-act="closedlg">${tr("Back","Quay lại")}</button>
    <button class="primary" data-act="main" data-k="${id}">${tr("Lead with","Chọn")} ${c.name}</button></div></section>`;
}

export function tracker(j,tr) {
  const q=j.personal;
  if(!q)return "";
  const story=chronicles[j.main], person=CHARACTERS[story.witness].name;
  const site=tr(...sites[trace(j)?.site??story.site]);
  const goal=[
    j.delve ? tr("Return to town · "+person,"Về thị trấn · "+person) : tr(`Meet ${person} · ${tr(...places[story.place])}`,`Gặp ${person} · ${tr(...places[story.place])}`),
    tr(`Any expedition · Find the ${site} ✦`,`Chuyến đi bất kỳ · Tìm ${site} ✦`),
    tr("Examine the clue and decide","Xem manh mối và lựa chọn"),
    tr("Defeat the guardian at the end","Hạ trùm ở cuối đường"),
    tr("Read the ending","Đọc kết cục")
  ][q.stage];
  const steps=[tr("Meet","Gặp"),tr("Search","Tìm"),tr("Decide","Chọn"),tr("Boss","Trùm"),tr("Ending","Kết")];
  return `<button class="storyline" data-act="personal">
    <span class="seal">✦</span><span><small>${tr("Leader’s story","Chuyện của đội trưởng")} · ${q.stage+1}/5</small>
    <b>${tr(...story.title)}</b></span><span>${tr("Next","Việc tiếp theo")}: ${goal} ›</span>
    <span class="steps">${steps.map((s,i)=>`<i class="${i<q.stage?"done":i===q.stage?"now":""}">${i<q.stage?"✓ ":""}${s}</i>`).join("")}</span></button>`;
}

const boon=(i,tr)=>i===0?tr("Leader begins fights with +25 ultimate gauge","Đội trưởng vào trận với sẵn 25 điểm tuyệt chiêu"):tr("See 1 stop farther","Nhìn trước thêm 1 chặng");
export function lines(id,stage,tr,choice){
  const c=chronicles[id], w=c.witness, site=tr(...sites[c.site]);
  const first=[id,tr(...c.motive)], secret=[id,tr(...c.secret)];
  if(stage===0)return [first,[w,tr(...c.question)],secret,
    [w,tr(`Look for a ✦ on your next expedition, at a ${site}.`,`Chuyến tới, hãy đi về phía dấu ✦. Thường là ở ${site}.`)]];
  if(stage===1)return [first,[w,tr(`Follow the ✦ on the map, at a ${site}. Take another road and it moves to a stop ahead of you.`,`Đi theo dấu ✦ trên bản đồ, thường ở ${site}. Lỡ rẽ đường khác, dấu ✦ sẽ chuyển sang chặng phía trước.`)]];
  if(stage===2)return [[id,tr(...c.clue)],[w,tr("Now that you know, what will you do?","Biết chuyện rồi, bạn định làm gì?")]];
  const path=c.choices[choice];
  if(stage===3)return [[id,tr(...path.label)+"."],[w,tr("Defeat the guardian on the last floor.","Hạ trùm ở tầng cuối là xong.")]];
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
      ${stage===3 && last?`<small class="boon">✦ ${boon(choice,tr)}</small>`:""}
      <div class="story-buttons">
      ${line>0?`<button data-act="prevline" aria-label="${tr("Previous","Câu trước")}">‹</button>`:""}
      ${decisions?arc.choices.map((branch,i)=>`<button class="decision" data-act="branch" data-i="${i}"><b>${tr(...branch.label)}</b><small>${boon(i,tr)}</small></button>`).join(""):`<button class="primary" data-act="${action}">${label} ›</button>`}</div>
    </div></section>`;
}
