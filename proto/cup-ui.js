// The Moat Cup on the Arena panel, after each match, and in Heroes & records.
import { CHARACTERS, FOES, RELICS } from "./data.js";
import { CUP, RULES } from "./content/story/cup.js";
import { relicArt } from "./relic-art.js";
import { MAX_RELICS } from "./content/relics.js";
import { cupUp, cupWins, matchXp, nextMatch } from "./engine/cup.js";
import { token } from "./stage.js";

const voice=([who,...text],tr)=>`<p class="voice"><span>${token(who,"46px")}</span><span><b>${CHARACTERS[who].name}</b> ${tr(...text)}</span></p>`;
const ladder=(won,tr)=>`<div class="cup-ladder" role="img" aria-label="${tr(`${won} of ${CUP.length} matches won`,`Đã thắng ${won}/${CUP.length} trận`)}">${CUP.map((_,i)=>`<i class="${i<won?"done":i===won?"now":""}"></i>`).join("")}</div>`;
const lesson=(level,tr)=>tr(`Practice now teaches up to level ${level}, on every journey.`,`Từ giờ đấu tập dạy được tới cấp ${level}, ở mọi hành trình.`);
export const teamName=(at,tr)=>tr(...CUP[at].team);
export const houseRule=(at,tr)=>CUP[at]?.rule ? `${tr("House rule","Luật sân")}: ${tr(...RULES[CUP[at].rule].text)}` : "";

// What the visitors add for relics, levels and Advances, said plainly so a relic never feels like a trap.
export function visitors(state,m,tr) {
  const {relics,party}=cupUp(state,m), why=[relics && tr(`${relics} levels for your relics`,`${relics} cấp vì cổ vật bạn mang`),party && tr(`${party} levels to match your party`,`${party} cấp để ngang sức phe mình`)].filter(Boolean);
  return why.length ? `${tr("The visitors add","Đội khách mạnh thêm")} ${why.join(tr(" and "," và "))}.` : "";
}
export function cupCard(state,level,done,t,tr) {
  if(state.J.daily) return "";
  const won=cupWins(state), m=nextMatch(state);
  const head=`<h3>🏆 ${tr("The Moat Cup","Cúp Hào Nước")} <small>${won}/${CUP.length}</small></h3>${ladder(won,tr)}`;
  if(!m) return `<section class="cup won">${head}<p>${tr("Your name is on the cup, spelled almost correctly.","Tên bạn đã được khắc lên cúp, gần như đúng chính tả.")}</p></section>`;
  const prize=[m.prize && tr("one relic","một cổ vật"),m.teaches && tr(`practice up to level ${m.teaches} for good`,`đấu tập dạy tới cấp ${m.teaches}, giữ mãi`),`${matchXp(m)} XP`].filter(Boolean).join(" · ");
  return `<section class="cup">${head}
    <p><b>${tr(`Match ${won+1}`,`Trận ${won+1}`)}: ${tr(...m.team)}</b></p>
    <div class="opponents">${m.foes.map(f=>`<span>${token(f,"52px")}${t(FOES[f].name)}</span>`).join("")}</div>
    ${voice(m.before,tr)}
    ${m.rule?`<p class="house">${houseRule(won,tr)}</p>`:""}
    <p class="tip">${tr("Prize","Phần thưởng")}: ${prize}.<br>${tr("Suggested level","Nên đạt cấp")} ${m.level}. ${level<m.level?`⚠ ${tr(`Your leader is level ${level}.`,`Đội trưởng đang cấp ${level}.`)}`:""} ${visitors(state,m,tr)} ${tr("Losing costs nothing but HP.","Thua chỉ mất máu, không mất nhân vật.")}</p>
    <button class="primary" data-act="cup" ${done?"disabled":""}>${done?tr("Rest until tomorrow","Mai đấu tiếp"):tr("Play the match · 1 watch","Vào trận · tốn 1 buổi")}</button></section>`;
}
export function cupResult(at,won,t,tr) {
  if(!won) return "";
  const m=CUP[at], full=m.prize && !won.relic;
  return `<div class="card cup">${ladder(at+1,tr)}<p><b>🏆 ${tr(`The Moat Cup: ${at+1} of ${CUP.length}`,`Cúp Hào Nước: ${at+1}/${CUP.length}`)}</b></p>${voice(m.after,tr)}
    ${won.relic?`<p class="goal">${relicArt(won.relic,"64px")} ${tr("Relic","Cổ vật")}: <b>${t(RELICS[won.relic].name)}</b> · ${t(RELICS[won.relic].text).replace(/\[\[(.+?)\]\]/g,(_,w)=>t(w))}</p>`:full?`<p class="tip">${tr(`You already carry ${MAX_RELICS} relics, so this one stays in the case.`,`Bạn đã mang đủ ${MAX_RELICS} cổ vật nên món này ở lại trong tủ kính.`)}</p>`:""}
    ${won.teaches?`<p class="goal">★ ${lesson(won.teaches,tr)}</p>`:""}</div>`;
}
export const cupRecord=(state,tr)=>cupWins(state) ? `<p>🏆 ${tr("The Moat Cup","Cúp Hào Nước")} ${cupWins(state)}/${CUP.length}</p>` : "";
