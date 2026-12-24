import {trace} from "./engine/chronicle.js";
import { W, H } from "./delve.js";
import { token } from "./stage.js";
import { FOES } from "./data.js";
import { WORDS } from "./content/vi/words.js";

const symbols = [
  ["Retreat gate","Cổng rút lui"],["Stairs","Cầu thang"],["Locked door","Cửa khóa"],["Key","Chìa khóa"],
  ["Healing fountain","Suối hồi máu"],["Restoration altar","Bàn hồi sinh"],["Captive","Tù nhân"],["Chest","Rương"]
];

const foeName=(key,tr)=>tr(FOES[key].name,WORDS[FOES[key].name]??FOES[key].name);
export const visible = (d,x,y) => Math.abs(x-d.pos[0])+Math.abs(y-d.pos[1])<=d.rad;
const matches = (p,x,y) => p && p[0]===x && p[1]===y;

export function visibleEnemy(d,m) {
  return m.alive && visible(d,m.x,m.y) && (!m.hidden || m.noticed);
}

function objectAt(d,x,y) {
  const {F}=d;
  if(matches(F.entrance,x,y)) return 8;
  if(matches(F.exit,x,y)) return 9;
  if(matches(F.gate,x,y) && !d.gateOpen) return 10;
  if(matches(F.key,x,y) && !d.hasKey) return 11;
  if(matches(F.heal,x,y) && !d.healUsed) return 12;
  if(matches(F.altar,x,y) && !d.altarUsed) return 13;
  if(matches(F.captive?.pos,x,y) && !d.freed) return 14;
  if(F.chests.some(c=>!c.open && c.x===x && c.y===y)) return 15;
  return null;
}

function tile(index) {
  return `<span class="tile-art" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*100/3}%"></span>`;
}

export function fieldGuide(tr) {
  return `<div class="field-guide">${symbols.map((names,i)=>`<span>${tile(i+8)}${tr(...names)}</span>`).join("")}</div>`;
}

export function floorMap(j,tr,face) {
  const d=j.delve, seen=new Set(d.rev), vault=(d.region && d.region!=="marsh") || d.floor===2 && j.route==="crypt";
  const target=trace(j);
  const foes=d.F.monsters.filter(m=>visibleEnemy(d,m));
  let html="";
  for(let y=0;y<H;y++) for(let x=0;x<W;x++) {
    if(!seen.has(x+","+y)) {
      html+='<div class="cell fog" aria-hidden="true"></div>';
      continue;
    }
    const leader=matches(d.pos,x,y), wall=d.F.grid[y][x]==="#";
    const distance=Math.abs(x-d.pos[0])+Math.abs(y-d.pos[1]);
    const m=foes.find(u=>u.x===x && u.y===y);
    const obj=objectAt(d,x,y), tale=!d.eventDone && !leader && matches(d.F.event,x,y);
    const idx=obj??((vault?4:0)+(wall?2:0)+((x*13+y*7+x*y)%2));
    const label=leader?tr("Party","Đội"):m?foeName(m.type,tr):obj?tr(...symbols[obj-8]):tale?tr("Strange meeting","Cuộc gặp lạ"):tr("Path","Đường đi");
    const state=[matches(target?.pos,x,y)?"personal-site":"",wall?"wall":"path",visible(d,x,y)?"lit":"memory",obj||tale?"treasure":"",leader?"leader":"",m?"enemy":"",!wall&&distance===1?"step":""].join(" ");
    const direction=distance===1&&!wall&&!obj&&!m&&!tale ? `<i style="rotate:${Math.atan2(y-d.pos[1],x-d.pos[0])}rad"></i>`:"";
    const actor=leader?`<span class="walker" data-walker="party">${face(j.main)}</span>`:m?`<span class="walker" data-walker="${m.id}">${token(m.type)}</span>`:"";
    html+=`<div class="cell ${state}" data-x="${x}" data-y="${y}" ${wall?'aria-hidden="true"':`data-act="cell" role="button" tabindex="${distance===1?0:-1}" aria-label="${label} ${x+1}, ${y+1}" title="${label}"`}>${tile(idx)}${tale?'<b class="rumour">?</b>':""}${direction}${actor}</div>`;
  }
  return `<div class="grid ${vault?"vault":""}" aria-label="${tr("Dungeon map","Bản đồ hầm")}" style="--w:${W};--px:${100*(d.pos[0]+.5)/W}%;--py:${100*(d.pos[1]+.5)/H}%">${html}</div>`;
}

// Only interpolate actors that were actually visible on the preceding turn.
export function animateStep(old,grid) {
  if (!old || old.parentElement.className!==grid.parentElement.className) return;
  if(grid.parentElement.classList.contains("close-view")){
    const translate=map=>["--left","--top"].map(k=>"-"+map.parentElement.style.getPropertyValue(k)).join(" ");
    grid.animate([{translate:translate(old)},{translate:translate(grid)}],{duration:210,easing:"ease-out"});
  }
  const stride=grid.querySelector(".cell").offsetWidth+1;
  for(const walker of grid.querySelectorAll(".walker")) {
    const prev=old.querySelector(`[data-walker="${walker.dataset.walker}"]`)?.parentElement.dataset;
    const cell=walker.parentElement.dataset;
    if(!prev) continue;
    const dx=(prev.x-cell.x)*stride, dy=(prev.y-cell.y)*stride;
    if(dx||dy) walker.animate([
      {translate:`${dx}px ${dy}px`},
      {translate:`${dx*.48}px ${dy*.48-stride*.23}px`,rotate:dx>0?"-6deg":"6deg"},
      {translate:"0 0",rotate:"0deg"}
    ],{duration:210,easing:"ease-out"});
  }
  const now=grid.querySelectorAll(".cell");
  old.querySelectorAll(".cell").forEach((cell,i)=>{
    if(cell.classList.contains("fog") && !now[i].classList.contains("fog"))
      now[i].animate([{opacity:0,scale:".7"},{opacity:1,scale:"1"}],290);
  });
}
export function surroundings(d,tr) {
  if(d.noticeTurn===d.turn) return d.log.at(-1);
  if(matches(d.F.entrance,...d.pos)) return tr("Blue portal · Retreat available","Cổng xanh · Có thể rút lui");
  const nearby=[];
  for(const cell of d.rev) {
    const [x,y]=cell.split(",").map(Number);
    const dx=x-d.pos[0],dy=y-d.pos[1];
    if(!visible(d,x,y)||(!dx&&!dy)) continue;
    const foe=d.F.monsters.find(m=>m.x===x&&m.y===y&&visibleEnemy(d,m));
    const obj=objectAt(d,x,y);
    const tale=!d.eventDone && matches(d.F.event,x,y);
    if(!foe && !tale && (!obj || obj===8))continue;
    const direction=(dx<0?"←":dx>0?"→":"")+(dy<0?"↑":dy>0?"↓":"");
    const name=foe?foeName(foe.type,tr):tale?tr("Strange meeting","Cuộc gặp lạ"):tr(...symbols[obj-8]);
    nearby.push({distance:Math.abs(dx)+Math.abs(dy),text:`${direction} ${name}`});
  }
  if(nearby.length)return nearby.sort((a,b)=>a.distance-b.distance).slice(0,2).map(entry=>entry.text).join(" · ");
  const percent=Math.round(d.rev.length*100/(W*H));
  return tr(`${percent}% explored · Tap a path to move`,`Đã khám phá ${percent}% · Chạm đường để đi`);
}

export function encounterIntro(box,b,tr) {
  const title=b.headStart?.[1]?tr("Ambush!","Phục kích!"):b.headStart?.[0]?tr("First strike","Ra tay trước"):tr("Encounter","Chạm trán");
  const lead=b.foes.find(k=>FOES[k].boss)??b.foes[0];
  const ribbon=document.createElement("div");
  ribbon.className="contact";
  ribbon.setAttribute("aria-hidden","true");
  ribbon.innerHTML=`${token(lead,"80%")}<div><small>${title}</small><b>${foeName(lead,tr)}</b></div>`;
  box.append(ribbon);
  ribbon.animate([{translate:"-100% 0",opacity:0},{offset:.2,translate:"0",opacity:1},{offset:.78,translate:"0",opacity:1},{translate:"100% 0",opacity:0}],{duration:1100,easing:"ease-out"}).onfinish=()=>ribbon.remove();
}

