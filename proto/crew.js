// Under the field during a battle: whose turn is next, and one card per fighter with HP, what is ready and what ails them.
import { CLASSES } from "./data.js";
import { upcoming } from "./engine/turns.js";
import { token } from "./stage.js";

const face=(u,size)=>token(u.key,size,u.branchIndex);
const card=u=>`<div class="mate ${u.side?"them":"us"}" data-u="${u.id}" style="--c:${CLASSES[u.cls]?.color??"#a55"}"><b>${u.name}</b><span class="face">${face(u,"44px")}</span><span class="vitals"><span class="meter life"><i></i><em></em></span>${u.ult||u.side&&u.skill?`<span class="meter power"><i></i></span>`:""}</span><small class="ready"></small><span class="ails"></span></div>`;
export const crewHtml=(units,tr)=>`<div id="turns" class="turns" aria-hidden="true"><small>${tr("Next","Sắp tới")}</small><span></span></div>
  <div id="status-list" class="crew" data-ready="${tr("Ultimate!","Tuyệt chiêu!")}" data-soon="${tr("Skill ready","Có chiêu rồi")}" data-wait="${tr("Skill in {n}","Chiêu sau {n} lượt")}" data-one="${tr("Skill in 1","Chiêu sau 1 lượt")}">${["us","them"].map((s,side)=>`<div class="side ${s}">${units.filter(u=>u.side===side).map(card).join("")}</div>`).join("")}</div>`;
const put=(e,html)=>{ if(e && e.innerHTML!==html) e.innerHTML=html; };
export function showCrew(list,fr,units,badge,gauge) {
  const say=list.dataset;
  for(const s of fr.units) {
    const e=list.querySelector(`[data-u="${s.id}"]`), u=units.find(x=>x.id===s.id); if(!e) continue;
    const share=s.hp/s.maxHp, full=u.ult && s.gauge>=100 && !(s.ucd>0);
    e.classList.toggle("down",!s.alive); e.classList.toggle("low",s.alive && share<.35); e.classList.toggle("full",!!full && s.alive);
    e.querySelector(".life i").style.width=share*100+"%"; put(e.querySelector(".life em"),String(Math.max(0,s.hp)));
    const p=e.querySelector(".power i"); if(p) p.style.width=gauge(u,s)+"%";
    put(e.querySelector(".ready"),!s.alive?"":full && !s.side && !u.side?say.ready:!u.skill?"":s.scd>0?(s.scd===1?say.one:say.wait.replace("{n}",s.scd)):say.soon);
    const ails=[...s.st]; if(s.tenacity>0) ails.push({k:"tenacity",dur:s.tenacity});
    put(e.querySelector(".ails"),s.alive?ails.map(t=>badge(t,true)).join(""):"");
  }
  const row=document.querySelector("#turns span"); if(!row) return;
  const over=!fr.units.some(u=>u.alive && u.id[0]==="p") || !fr.units.some(u=>u.alive && u.id[0]==="e");
  put(row,over?"":upcoming(fr.units).map(id=>{ const u=units.find(x=>x.id===id); return `<i class="${u.side?"them":"us"}">${face(u,"34px")}</i>`; }).join(""));
}
