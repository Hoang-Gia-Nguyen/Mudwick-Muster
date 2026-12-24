import { CHARACTERS, STATUS } from "./data.js";
import { chronicles, places, sites, trace } from "./engine/chronicle.js";
import { token } from "./stage.js";
import { splash } from "./ultimate.js";
import { kw, label } from "./kw.js";

export const skillsVI={
  shieldup:["Che chắn đồng đội cùng hàng trong 2 ô.","Đổi chỗ với người ngay sau lưng và khiêu khích địch."],
  duck:["Làm choáng một mục tiêu cách 2–4 ô.","Làm chậm một cụm địch cách 2–4 ô."],
  chorus:["Tăng tốc đồng minh trong phạm vi 3 ô.","Khiêu khích và làm yếu một địch trong 3 ô."],
  mimic:["Nhận khiên và khiến địch trong 3 ô câm lặng.","Sao chép đòn đánh và hiệu ứng của địch trong 3 ô."],
  claim:["Gây sát thương lớn trong 3 ô và tăng sức mạnh bản thân.","Quét cột trước mặt và tăng sức mạnh bản thân."],
  tangle:["Trói mục tiêu cách 2–4 ô.","Làm chậm mục tiêu cách 2–4 ô."],
  braceup:["Nhận một lớp khiên.","Nhận một lớp khiên."]
};
export const ultVI={
  pleasedont:"Đẩy lùi và làm choáng địch cùng hàng trong 3 ô.",
  typo:"Đổi chỗ và đánh dấu hai kẻ địch cách xa nhau nhất trong tầm 4 ô.",
  ballad:"Tăng sức mạnh cho cả đội.",personhood:"Gây sát thương lớn và làm yếu mọi địch trong 3 ô.",
  dragon:"Phun lửa xuyên hàng và cột của mục tiêu trong 3 ô.",
  pebbles:"Ném mưa đá vào nhóm địch trong phạm vi 4 ô.",
  panic:"Làm yếu mọi kẻ địch kề bên."
};
const shapes={touch:"Cận chiến",arc:"Bắn vòng cung",line:"Bắn thẳng",pole:"Đâm thẳng",sweep:"Quét cột",burst:"Đánh lan"};
const statusVI={mark:"đánh dấu",root:"trói",weaken:"làm yếu",dazzle:"chói mắt",silence:"câm lặng",slow:"làm chậm"};
export function attackText(c,tr) {
  const rider=c.attack.rider?.status, shape=c.attack.shape;
  const range=({touch:"1",arc:"2–4",line:"1–3",pole:"1–2",sweep:"1",burst:"1–"+(c.attack.max??3)})[shape];
  const attack=`${shapes[shape]} · ${range} ô${rider?" · "+(statusVI[rider]??STATUS[rider].name):c.attack.push?" · đẩy lùi":""}`;
  return tr(c.attack.text,attack);
}
function techniques(c,tr) {
  return `<div class="moves">
    <p><b>${tr("Attack","Đánh thường")} · ${c.attack.name}</b>${kw(attackText(c,tr))}</p>
    <p><b>${tr("Skill","Kỹ năng")} · ${c.skill.name} · ${c.skill.cd} ${tr("turns","lượt")}</b>
    ${c.styles.map((s,i)=>`<span><em>${s.name}</em> · ${kw(tr(c.skill.text[s.variant],skillsVI[c.skill.id][i]))}</span>`).join("")}</p>
    <p><b>${tr("Ultimate","Tuyệt chiêu")} · ${c.ult.name}</b>${kw(tr(c.ult.text,ultVI[c.ult.id]))}</p>
  </div>`;
}

export function dossier(id,tr){
  const c=CHARACTERS[id], story=chronicles[id];
  return `<section class="dossier">
    <div class="profile"><img src="${splash(id)}" alt=""><div><h2>${c.name}</h2>
    <b>${label(c.cls)} · ${label(c.role)}</b>
    <div>${tr("HP","Máu")} ${c.hp}　${tr("Power","Sức mạnh")} ${c.power}　${tr("Speed","Tốc độ")} ${c.speed}</div></div></div>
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
    tr("Defeat the guardian and take the stairs","Hạ trùm rồi lên cầu thang"),
    tr("Read the ending","Đọc kết cục")
  ][q.stage];
  const steps=[tr("Meet","Gặp"),tr("Search","Tìm"),tr("Decide","Chọn"),tr("Boss","Trùm"),tr("Ending","Kết")];
  return `<button class="storyline" data-act="personal">
    <span class="seal">✦</span><span><small>${tr("Leader’s story","Chuyện của đội trưởng")} · ${q.stage+1}/5</small>
    <b>${tr(...story.title)}</b></span><span>${tr("Next","Việc tiếp theo")}: ${goal} ›</span>
    <span class="steps">${steps.map((s,i)=>`<i class="${i<q.stage?"done":i===q.stage?"now":""}">${i<q.stage?"✓ ":""}${s}</i>`).join("")}</span></button>`;
}

const boon=(i,tr)=>i===0?tr("Leader begins fights with +25 ultimate gauge","Đội trưởng vào trận với sẵn 25 điểm tuyệt chiêu"):tr("+1 sight in the marsh","Nhìn xa thêm 1 ô trong đầm lầy");
export function lines(id,stage,tr,choice){
  const c=chronicles[id], w=c.witness, place=tr(...places[c.place]),site=tr(...sites[c.site]);
  const first=[id,tr(...c.motive)], secret=[id,tr(...c.secret)];
  if(stage===0)return [first,[w,tr(...c.question)],secret,
    [w,tr(`Then search the marsh. Look for the ${site} marked ✦. Someone left you a message.`,`Vậy hãy vào đầm lầy. Tìm ${site} có dấu ✦. Có người để lại lời nhắn cho bạn.`)]];
  if(stage===1)return [secret,[w,tr(`Remember our talk at the ${place}? Find the ${site} in the marsh. Check the marked chest or portal if the landmark is gone.`,`Còn nhớ cuộc gặp ở ${place} chứ? Tìm ${site} trong đầm lầy. Nếu không có, tìm dấu ✦ ở rương hoặc cổng xanh.`)]];
  if(stage===2)return [[id,tr(...c.clue)],[w,tr("The press is already rolling. What will you do?","Máy in đã chạy rồi. Bạn định làm gì?")]];
  const path=c.choices[choice];
  if(stage===3)return [[id,tr(...path.label)+"."],[w,tr("Beyond the guardian, the eastern stairs lead to the press.","Qua được kẻ canh cửa, cầu thang phía đông sẽ đưa ta tới xưởng in.")]];
  return [[id,tr(...c.clue)],[id,tr(...path.label)+"."],[id,tr(...path.ending)]];
}

export function actors(left,right,speaker){
  return `<div class="cast">${[left,right].filter((k,i)=>i===0||k!==left).map((k,i)=>`<div class="actor ${i?"right":"left"} ${speaker===k?"speaking":""}">${token(k)}</div>`).join("")}</div>`;
}

export function visualNovel(id,stage,line,tr,choice) {
  const arc=chronicles[id], script=lines(id,stage,tr,choice);
  const [speaker,text]=script[line], last=line===script.length-1;
  const setting=stage>=4?"press":stage>=2?"marsh":["inn","tavern"].includes(arc.place)?"tavern":"quay";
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
