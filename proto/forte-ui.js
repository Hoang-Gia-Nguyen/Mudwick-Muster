// How a hero's specialty (content/fortes.js) looks on every screen: a tag, a card, and a call-out in battle.
import { forteOf } from "./content/fortes.js";
import { CHARACTERS } from "./data.js";
import { splash } from "./ultimate.js";
import { kw } from "./kw.js";

export const forteTag=(k,tr)=>forteOf(k) ? `<strong class="niche">${tr(...forteOf(k).tag)}</strong>` : "";
export const forteCard=(k,tr)=>{ const f=forteOf(k); return f ? `<div class="forte"><small>${tr("Specialty","Sở trường")}</small><b>${tr(...f.tag)}</b><p><i>${tr(...f.name)}</i>${kw(tr(...f.text))}</p></div>` : ""; };
export const pips=(have,need)=>Array.from({length:need},(_,i)=>`<i class="${i<have?"on":""}"></i>`).join("");
// The first time a specialty works in a battle, its hero slides across the field.
export function callOut(box,unit,vi,ms) {
  const f=forteOf(unit.key); if(!box || !f) return;
  box.querySelector(".callout")?.remove();
  const el=document.createElement("div"); el.className="callout"; el.setAttribute("aria-hidden","true"); el.style.setProperty("--ms",ms+"ms");
  el.innerHTML=`<img src="${splash(unit.key,unit.branchIndex)}" alt=""><span><small>${CHARACTERS[unit.key].name}</small><b>${f.name[vi?1:0]}</b><em>${f.tag[vi?1:0]}</em></span>`;
  box.append(el); setTimeout(()=>el.remove(),ms);
}
