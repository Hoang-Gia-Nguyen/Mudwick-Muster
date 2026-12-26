import {trace} from "./engine/chronicle.js";
import { known, nexts, nodeOf } from "./path.js";
import { token } from "./stage.js";
import { REGIONS } from "./engine/regions.js";
import { FOES } from "./data.js";
import { TRAITS } from "./content/traits.js";
import { WORDS } from "./content/vi/words.js";

export const foeName=(key,tr)=>tr(FOES[key].name,WORDS[FOES[key].name]??FOES[key].name);
// Painted tiles from media/delve.webp, by position in the sheet.
const ART={start:8,stairs:9,vault:10,rest:12,captive:14,chest:15};
const tile=index=>`<span class="tile-art" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*100/3}%"></span>`;
const NAMES={
  start:["Blue portal","Cổng xanh"],fight:["Fight","Trận đánh"],elite:["Tough fight","Quái mạnh"],event:["Strange meeting","Chuyện dọc đường"],
  rest:["Rest stop","Trạm nghỉ"],chest:["Chest","Rương kho báu"],vault:["Iron door","Cửa sắt"],trader:["Swap stall","Sạp đổi đồ"],captive:["Captive","Người bị bắt"],
  stairs:["Stairs","Cầu thang"],guardian:["Guardian","Trùm"],hidden:["Too far to tell","Chưa nhìn rõ"]
};
// What the party can tell about a stop. Surprises (a chest that bites, an ambush) stay secret until it is entered.
export const faceOf=(d,n)=>!known(d,n) ? "hidden" : n.kind==="end" ? n.foes?"guardian":"stairs" : n.kind;
export const SPOIL={spark:["⚡","Your party moves sooner in the next fight","Trận sau phe mình được ra tay sớm hơn"],feast:["♥","Everyone heals 25%","Cả đội hồi 25% máu"],lesson:["▲","50% more XP","Thêm 50% XP"]};
// Maps drawn before relics became rare still carry the old "relic" mark.
export const spoilKey=n=>SPOIL[n.spoils] ? n.spoils : "spark";
const spoilOf=n=>SPOIL[spoilKey(n)];
export const stopName=(d,n,tr)=>tr(...NAMES[faceOf(d,n)]);
const shows=(d,n)=>["fight","elite","guardian"].includes(faceOf(d,n));

export function stopText(d,n,tr,level) {
  const face=faceOf(d,n);
  if(shows(d,n)) {
    const lead=face==="guardian" ? "" : n.nap ? tr("They are dozing: your party starts first. ","Chúng đang ngủ gật: phe mình được ra tay trước. ") : "";
    return `${n.foes.map(k=>`<span class="foechip">${token(k,"34px")}${foeName(k,tr)}</span>`).join("")}<small>${tr("Level","Cấp")} ${level+(face==="elite"?1:0)} · ${lead}${face==="elite"&&TRAITS[n.trait]?`<b class="trait-name">${TRAITS[n.trait].mark} ${tr(...TRAITS[n.trait].name)}</b>: ${tr(...TRAITS[n.trait].text)} `:""}${face==="elite"?tr("This one is harder to beat. A win gives a relic and 50% more XP, and heals 20%.","Trận này khó hơn. Nếu thắng, bạn được một cổ vật, thêm 50% XP và hồi 20% máu."):face==="guardian"?(d.floor<(REGIONS[d.region]?.floors??1)?tr("Beat it to reach the next room.","Hạ xong thì sang phòng tiếp theo."):tr("Beat it to finish.","Hạ xong là về đích.")):`${spoilOf(n)[0]} ${tr(...spoilOf(n).slice(1))}.`}</small>`;
  }
  return `<small>${{
    stairs:tr("The stairs lead down to the next floor. Everyone heals 15%.","Cầu thang dẫn xuống tầng tiếp theo. Cả đội hồi 15% máu."),
    event:tr("Somebody or something is waiting. You choose what to do. Now and then it is a trap.","Có ai đó hoặc thứ gì đó đang đợi. Bạn chọn cách xử lý. Thỉnh thoảng đó là một cái bẫy."),
    rest:tr("Rest, train, or bring back a fallen friend. You can also leave the expedition from here.","Nghỉ hồi máu, tập luyện hoặc gọi đồng đội đã gục dậy. Cũng có thể rút lui từ đây."),
    chest:tr("You pick one of two relics without a fight. Be careful, because some chests bite.","Bạn được chọn một trong hai cổ vật mà không phải đánh. Nhưng cẩn thận, vài chiếc rương biết cắn."),
    vault:tr("Three relics wait behind a lock. Hilda or a permit can open it. Anyone else has to force the door.","Ba cổ vật nằm sau ổ khóa. Có Hilda hoặc giấy phép thì mở được, không thì phải phá cửa."),
    trader:tr("You can trade one relic for another or pay with health. There is no fight.","Bạn đổi cổ vật này lấy cổ vật khác, hoặc trả bằng máu. Ở đây không phải đánh."),
    captive:tr("Someone is tangled in a net and could use your help.","Có người mắc trong lưới, đang cần bạn giúp."),
    hidden:tr("Get closer to see what is there. Night shortens your sight.","Phải lại gần hơn mới biết ở đó có gì. Ban đêm bạn nhìn trước được ít chặng hơn."),
    start:tr("This is the way in, and also the way out.","Đây là lối vào, cũng là lối ra.")
  }[face]}</small>`;
}

// Stops sit on four lanes with a little seeded wobble, so the roads look walked rather than ruled.
const wobble=(n,k)=>((n.row*37+n.col*53+k*29)%13-6)/6;
const placeX=n=>(n.col+.5)*25+(n.row&&n.kind!=="end" ? wobble(n,1)*4 : 0);
const placeY=(n,rows)=>(n.row+.5+(n.row&&n.kind!=="end" ? wobble(n,2)*.1 : 0))*100/(rows+2);
const heart=d=>{ const face=n=>faceOf(d,n); return n=>{
  if(shows(d,n)) return token(n.foes[0]);
  if(face(n)==="event") return "<b>?</b>";
  if(face(n)==="trader") return "<b>⇄</b>";
  if(face(n)==="hidden") return "<b>·</b>";
  return tile(ART[face(n)]);
}; };

export function pathMap(j,tr,face,chosen) {
  const d=j.delve, {rows,nodes}=d.map, open=nexts(d).map(n=>n.id), walked=new Set(d.trail), art=heart(d), clue=trace(j)?.id;
  const reach=new Set([d.at]); for(const n of nodes) if(reach.has(n.id)) n.next.forEach(id=>reach.add(id));
  const roads=nodes.flatMap(n=>n.next.map(id=>{
    const to=nodeOf(d,id), x1=placeX(n), y1=placeY(n,rows), x2=placeX(to), y2=placeY(to,rows), mid=(y1+y2)/2;
    const i=d.trail.indexOf(n.id), cls=i>=0&&d.trail[i+1]===id ? "walked" : n.id===d.at&&open.includes(id) ? "open" : reach.has(n.id) ? "" : "lost";
    return `<path class="${cls}" d="M${x1} ${y1}C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}"/>`;
  })).join("");
  const stops=nodes.map(n=>{
    const here=n.id===d.at, kind=faceOf(d,n), can=open.includes(n.id);
    const cls=["stop",kind,here?"here":"",can?"open":"",walked.has(n.id)&&!here?"done":"",!reach.has(n.id)&&!walked.has(n.id)?"lost":"",n.id===chosen?"chosen":"",n.id===clue?"personal-site":""].filter(Boolean).join(" ");
    return `<button class="${cls}" data-act="stop" data-id="${n.id}" style="left:${placeX(n)}%;top:${placeY(n,rows)}%" ${can||here?"":'tabindex="-1"'} aria-label="${stopName(d,n,tr)}${can?" · "+tr("you can go here","đi được"):here?" · "+tr("you are here","bạn đang ở đây"):""}">
      <span class="disc">${art(n)}</span>${faceOf(d,n)==="fight"?`<i class="spoil ${spoilKey(n)}">${spoilOf(n)[0]}</i>`:faceOf(d,n)==="elite"?`<i class="spoil relic">✦</i>${TRAITS[n.trait]?`<i class="trait-mark">${TRAITS[n.trait].mark}</i>`:""}`:""}${n.nap&&shows(d,n)?'<i class="nap">zZ</i>':""}${n.id===clue?'<i class="clue">✦</i>':""}${here?`<span class="walker" data-walker="party">${face(j.main)}</span>`:""}</button>`;
  }).join("");
  return `<div class="pathmap" role="group" aria-label="${tr("Expedition map","Bản đồ thám hiểm")}" style="--rows:${rows+2}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${roads}</svg>${stops}</div>`;
}
// One line under the map: only the marks that can be seen on it right now.
export function markLine(d,tr) {
  const seen=new Set(), {nodes}=d.map;
  for(const n of nodes) { const face=faceOf(d,n); if(face==="fight") seen.add(spoilKey(n)); if(face==="elite") seen.add("relic"); if(n.nap && shows(d,n)) seen.add("nap"); }
  const says={spark:["next fight starts sooner","trận sau ra tay sớm"],lesson:["more XP","thêm XP"],feast:["healing","hồi máu"],relic:["relic","cổ vật"],nap:["asleep","đang ngủ"]};
  return `<p class="mark-line">${Object.entries(says).filter(([k])=>seen.has(k)).map(([k,name])=>`<span>${k==="nap"?"<b>zZ</b>":`<i class="spoil ${k}">${SPOIL[k]?.[0]??"✦"}</i>`} ${tr(...name)}</span>`).join("")}</p>`;
}
export function mapKey(tr) {
  const line=(kind,art)=>`<span><span class="stop ${kind}"><span class="disc">${art}</span></span>${tr(...NAMES[kind])}</span>`;
  return `<div class="field-guide">${line("fight",token("toad"))}${line("elite",token("brute"))}${line("event","<b>?</b>")}${["rest","chest","vault"].map(k=>line(k,tile(ART[k]))).join("")}${line("trader","<b>⇄</b>")}${Object.entries({relic:["A relic to win","Có cổ vật"],spark:["Next fight starts faster","Trận sau ra tay sớm"],feast:["Heals the party","Hồi máu cả đội"],lesson:["More XP","Thêm XP"]}).map(([k,name])=>`<span><i class="spoil ${k}">${SPOIL[k]?.[0]??"✦"}</i>${tr(...name)}</span>`).join("")}</div>`;
}
// The party walks from the old stop to the new one.
export function animateWalk(from,map) {
  const walker=map.querySelector(".walker"), here=walker?.parentElement, old=from&&map.querySelector(`.stop[data-id="${from}"]`);
  if(!old||old===here) return;
  const dx=old.offsetLeft-here.offsetLeft, dy=old.offsetTop-here.offsetTop;
  walker.animate([{translate:`${dx}px ${dy}px`},{translate:`${dx*.66}px ${dy*.66-10}px`,rotate:"-5deg"},{translate:`${dx*.33}px ${dy*.33-10}px`,rotate:"5deg"},{translate:"0 0"}],{duration:460,easing:"ease-in-out"});
}

export function encounterIntro(box,b,tr) {
  const title=b.headStart?.[1]?tr("You are ambushed!","Phe mình bị phục kích!"):b.headStart?.[0]?tr("You strike first!","Phe mình ra tay trước!"):tr("Encounter","Chạm trán");
  const lead=b.foes.find(k=>FOES[k].boss)??b.foes[0];
  const ribbon=document.createElement("div");
  ribbon.className="contact";
  ribbon.setAttribute("aria-hidden","true");
  ribbon.innerHTML=`${token(lead,"80%")}<div><small>${title}</small><b>${foeName(lead,tr)}</b></div>`;
  box.append(ribbon);
  ribbon.animate([{translate:"-100% 0",opacity:0},{offset:.2,translate:"0",opacity:1},{offset:.78,translate:"0",opacity:1},{translate:"100% 0",opacity:0}],{duration:1100,easing:"ease-out"}).onfinish=()=>ribbon.remove();
}

