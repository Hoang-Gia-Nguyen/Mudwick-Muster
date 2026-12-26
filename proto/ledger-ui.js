// The town ledger: every long-running strand with its progress, the next step and a button that goes there.
import { CHARACTERS } from "./data.js";
import { CUP } from "./content/story/cup.js";
import { ERRANDS } from "./content/story/errands.js";
import { ledger, progress, suggest } from "./engine/ledger.js";
import { cupWins } from "./engine/cup.js";
import { sagaGoal } from "./saga-ui.js";
import { DARES } from "./engine/dares.js";
import { REGIONS } from "./engine/regions.js";
import { nextStep } from "./board.js";
import { token } from "./stage.js";
import { chronicles } from "./engine/chronicle.js";

const names={
  saga:["Main story","Cốt truyện chính"],lands:["Big places","Các vùng lớn"],leaders:["Leader stories","Chuyện của các đội trưởng"],guild:["Guild heroes","Nhân vật của hội"],
  cup:["The Moat Cup","Cúp Hào Nước"],errands:["Side expeditions","Thám hiểm phụ"],bonds:["Friendships","Tình bạn"],beasts:["Beast book","Sổ quái vật"]
};
const faces={saga:"brass",lands:"crownedLichBishop",guild:"honey",cup:"bench",beasts:"lilyShark"};
const go={
  saga:()=>'data-act="saga"',lands:r=>`data-act="go" data-id="marsh" data-land="${r.land?.id??""}"`,leaders:r=>r.who?'data-act="personal"':'data-act="newjourney"',guild:r=>r.who?`data-act="sidequest" data-k="${r.who}"`:'data-act="board"',
  cup:()=>'data-act="sel" data-id="brawl"',errands:()=>'data-act="go" data-id="marsh"',bonds:r=>r.pair?`data-act="bond" data-k="${r.pair}"`:'data-act="sel" data-id="tavern"',beasts:()=>'data-act="beasts" data-i="0"'
};
function step(state,r,tr) {
  if(r.done>=r.all) return tr("All done.","Đã xong hết.");
  switch(r.id) {
    case "saga": return sagaGoal(state,tr);
    case "lands": {
      if(!r.land) return tr("The next place opens as your leader levels up.","Đội trưởng lên cấp thì nơi tiếp theo sẽ mở.");
      const {id,tier,level}=r.land, name=tr(...REGIONS[id].name), at=r.ready?"":tr(`, suggested level ${level}`,`, nên đạt cấp ${level}`);
      return tier ? tr(`${name} on ${DARES[tier-1].name[0]}`,`${name}, mức ${DARES[tier-1].name[1]}`)+at : tr(`Clear ${name}`,`Chinh phục ${name}`)+at;
    }
    case "leaders": return r.who ? tr(`${CHARACTERS[r.who].name}: ${chronicles[r.who].title[0]}`,`${CHARACTERS[r.who].name}: ${chronicles[r.who].title[1]}`)
      : tr("This leader’s story is told. Start a journey with someone new.","Chuyện của đội trưởng này đã kể xong. Hãy đi hành trình mới với người khác.");
    case "guild": return r.who ? `${CHARACTERS[r.who].name}: ${nextStep(state,r.who,tr) ?? tr("is unlocked, so pick someone new","đã mở khóa, chọn người mới nhé")}` : tr("Pick a hero to recruit","Chọn một người để chiêu mộ");
    case "cup": { const m=CUP[cupWins(state)]; return tr(`Next: ${m.team[0]}, suggested level ${m.level}`,`Trận tới: ${m.team[1]}, nên đạt cấp ${m.level}`); }
    case "errands": { const e=ERRANDS.find(x=>x.id===r.errand); return `${CHARACTERS[e.patron].name}: ${tr(...e.title)}`; }
    case "bonds": return r.pair ? tr(`${r.pair.split("+").map(k=>CHARACTERS[k].name).join(" and ")} want to talk`,`${r.pair.split("+").map(k=>CHARACTERS[k].name).join(" và ")} có chuyện muốn nói`)
      : tr("Win two fights with the same friends, then let them talk","Thắng hai trận cùng nhau rồi để họ trò chuyện");
    default: return tr("Every new creature you beat fills a page","Hạ một loài mới là thêm một trang");
  }
}
export function ledgerButton(state,tr) {
  return `<button class="small ledger-link" data-act="ledger">${tr("To do","Sổ việc")} ${progress(ledger(state))}%</button>`;
}
// What the banner recommends once the main story is over.
export function nextUp(state,tr) {
  const r=suggest(ledger(state));
  return r ? `${tr(...names[r.id])}. ${step(state,r,tr)}` : tr("Everything is done. The town would like your autograph.","Xong tất cả rồi. Cả trấn đang xếp hàng xin chữ ký của bạn.");
}
export function ledgerPage(state,tr) {
  const rows=ledger(state), pick=suggest(rows), total=progress(rows);
  const face={...faces,leaders:state.J.main,errands:ERRANDS.find(e=>e.id===rows.find(r=>r.id==="errands").errand)?.patron ?? "cog",bonds:rows.find(r=>r.pair)?.pair.split("+")[0] ?? state.J.party[0] ?? state.J.main};
  return `<section class="ledger"><h2>${tr("The town ledger","Sổ việc của trấn")} <small>${total}%</small></h2>
    <div class="fill"><i style="width:${total}%"></i></div>
    ${rows.map(r=>`<button class="strand ${r===pick?"pick":""} ${r.done>=r.all?"full":""}" ${go[r.id](r)}>${token(face[r.id],"46px")}
      <span><b>${tr(...names[r.id])} <small>${r.done}/${r.all}</small></b>${r===pick?`<em class="now-tag">${tr("Do this next","Nên làm tiếp")}</em> `:""}<span class="next">${step(state,r,tr)}</span>
      <span class="fill"><i style="width:${Math.min(100,r.done/r.all*100)}%"></i></span></span><span aria-hidden="true">${r.done>=r.all?"✓":"›"}</span></button>`).join("")}
    <p class="tip">${tr("Everything here is kept between journeys.","Mọi thứ ở đây được giữ lại qua các hành trình.")}</p>
    <p><button class="primary" data-act="closedlg">${tr("Close","Đóng")}</button></p></section>`;
}
