// Dice checks on screen: who can try, what their chance is, and how the roll added up.
import { CHARACTERS } from "./data.js";
import { SKILLS } from "./engine/checks.js";
import { WORDS } from "./content/vi/words.js";
import { token } from "./stage.js";

const pct=x=>Math.round(x*100);
export function checkOption(label,option,act,i,tr,note="",id="") {
  return `<div class="check"><b>${label}</b><small>🎲 ${tr(...SKILLS[option.skill])} · ${tr("needs","cần")} ${option.need}${note} · ${tr("who tries?","ai thử?")}</small>
    <div class="tries">${option.testers.map((t,n)=>`<button class="try ${n?"":"best"}" data-act="${act}" data-id="${id}" data-i="${i}" data-who="${t.who}" ${option.allowed?"":"disabled"}>
      ${token(t.who,"38px")}<span><b>${CHARACTERS[t.who].name}</b><small>+${t.mod} · <em>${pct(t.chance)}%</em></small></span></button>`).join("")}</div></div>`;
}
export const checkRule=tr=>`<p class="tip">${tr("A die plus the bonus from trade and level. If it fails, only the one who tried gets hurt, but they learn from it.","Tung xúc xắc rồi cộng điểm nghề và cấp. Nếu thất bại, chỉ người thử bị đau, nhưng họ rút được kinh nghiệm.")}</p>`;
export function checkSum(c,tr) {
  const hero=CHARACTERS[c.who], trade=tr(hero.cls,WORDS[hero.cls]);
  const parts=[c.trade && `+ ${c.trade} (${trade})`,c.seasoned && `+ ${c.seasoned} (${tr("level","cấp")} ${c.level})`].filter(Boolean).join(" ");
  const why=c.die===6 && c.total<c.need ? tr("A 6 always works.","Ra 6 thì luôn thành công.") : c.die===1 && c.total>=c.need ? tr("A 1 always fails.","Ra 1 thì luôn thất bại.") : "";
  return `<div class="die ${c.ok?"good":"bad"}"><b data-die="${c.die}">${c.die}</b><span class="after-roll"><strong>${c.ok?tr("Success","Thành công"):tr("Not quite","Chưa được")}</strong>
    <small>${hero.name}: ${c.die} ${parts}${parts?` = ${c.total}`:""} · ${tr("needed","cần")} ${c.need}. ${why}</small></span></div>`;
}
// The die tumbles for a moment, then the outcome appears.
export function tumble(box,reduced) {
  const die=box.querySelector("[data-die]");
  if(!die || reduced) return;
  const scene=die.closest("section") ?? box, end=die.dataset.die; let n=0;
  scene.classList.add("rolling");
  const timer=setInterval(()=>{
    if(!die.isConnected) return clearInterval(timer);
    if(++n>9) { clearInterval(timer); die.textContent=end; scene.classList.remove("rolling"); return; }
    die.textContent=1+(Number(end)+n*4)%6;
  },65);
}
