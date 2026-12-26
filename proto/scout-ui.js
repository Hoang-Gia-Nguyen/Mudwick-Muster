// The sheet behind "Change" on a stage: today's team against its boss, and who of the player's own heroes would help.
import { CHARACTERS } from "./data.js";
import { FULL } from "./engine/scout.js";
import { LAWS } from "./content/laws.js";
import { kw } from "./kw.js";
import { mood } from "./engine/rehearse.js";
import { stageNo } from "./engine/areas.js";
import { token } from "./stage.js";
import { forteTag } from "./forte-ui.js";

export function scoutSheet({id,open,team,boss,varied,found,branch,law},tr) {
  const n=k=>CHARACTERS[k].name, m=found?mood({wins:found.base,runs:FULL}):0;
  const verdict=found && [tr("Your team should win this.","Đội này đánh được trùm rồi."),tr("Your team has the upper hand.","Đội này đang có lợi thế."),tr("It could go either way.","Trận này năm ăn năm thua."),tr("Your team will struggle here.","Đội này khó thắng được trùm.")][m];
  return `<section class="scout sheet"><h2><small>${stageNo(id)}</small> ${tr("Who comes along?","Mang ai theo?")}</h2>
    <div class="scout-face"><span class="us">${team.map(k=>token(k,"64px",branch(k))).join("")}</span><i>${tr("vs","đấu")}</i><span class="them">${boss.map(k=>token(k,"58px")).join("")}</span></div>
    ${LAWS[law]?`<p class="heads law"><b class="law-name">${LAWS[law].mark} ${tr(...LAWS[law].name)}</b> ${kw(tr(...LAWS[law].text))}</p>`:""}
    <div class="rehearsal m${m}" role="status">${found?`<b>${verdict}</b><i style="--win:${found.base/FULL*100}%"></i><small>${varied?tr(`Against different bosses, wins ${found.base} of ${FULL} rehearsals`,`Diễn tập ${FULL} lần với nhiều trùm khác nhau, thắng ${found.base}`):tr(`Wins ${found.base} of ${FULL} rehearsals against the boss`,`Diễn tập với trùm ${FULL} lần, thắng ${found.base}`)}</small>`:`<b>${tr("Your heroes are rehearsing…","Các tướng đang diễn tập…")}</b>`}</div>
    ${!found?`<div class="scout-wait" aria-hidden="true"><i></i><i></i><i></i></div>`:found.picks.length?`<h3>${found.picks[0].closer||found.picks[0].wins<12?tr("Closer, but not there yet","Chưa thắng ngay, nhưng đỡ hơn"):tr("Good against this boss","Tướng hợp với trùm này")}</h3>
      ${found.picks.map(p=>`<button class="scout-pick" data-act="scoutpick" data-k="${p.key}" data-i="${p.slot}">${token(p.key,"62px",branch(p.key))}<span><b>${n(p.key)}</b>${forteTag(p.key,tr)}<small>${team[p.slot]?tr(`Takes the place of ${n(team[p.slot])}`,`Vào thay ${n(team[p.slot])}`):tr("Joins the team","Vào thêm cho đủ đội")}</small></span><em>${p.closer?`▲<small>${tr("better","đỡ hơn")}</small>`:`${p.wins}/${FULL}<small>${tr("wins","trận thắng")}</small>`}</em></button>`).join("")}`
      :`<p class="tip">${m<2?tr("Nobody else you own would do much better.","Trong số tướng bạn có, chưa ai giúp được nhiều hơn."):tr("Nobody you own would change that alone. A few more levels will help the most.","Đổi một tướng cũng chưa đủ để thắng. Bạn nên lên thêm vài cấp trước.")}</p>`}
    <div class="sheet-foot">${open?`<button class="primary" data-act="enterstage" data-k="${id}">${tr("Enter the stage","Vào màn")}</button>`:""}<button data-act="heroes">${tr("See all heroes","Xem tất cả tướng")}</button><button data-act="closedlg">${tr("Close","Đóng")}</button></div></section>`;
}
