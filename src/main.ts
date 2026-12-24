import { t, vi, unlockName } from "./language.ts";
import "@fontsource/alegreya/vietnamese-400.css";
import "@fontsource/alegreya/vietnamese-400-italic.css";
import "@fontsource/alegreya/vietnamese-700.css";
import "@fontsource/alegreya/vietnamese-900.css";
import "@fontsource/unifrakturcook/latin-700.css";
import "@fontsource/alegreya/latin-400.css";
import "@fontsource/alegreya/latin-400-italic.css";
import "@fontsource/alegreya/latin-700.css";
import "@fontsource/alegreya/latin-900.css";
import "@fontsource/alegreya-sc/latin-700.css";
import "./style.css";
import ferry from "../art/pilot/web/ferry-operator.webp";
import inspector from "../art/pilot/web/guild-inspector.webp";
import clerk from "../art/pilot/web/dock-clerk.webp";
import smuggler from "../art/pilot/web/smuggler.webp";
import map from "./district.webp";
import {
  voices,
  lines,
  goals,
  places,
  issues,
  leadText,
  motives,
  motiveText,
  tier,
  factions,
} from "./world.ts";
import {
  act,
  hero,
  dieValue,
  objective,
  profession,
  preview,
  alternate,
  offers,
  traitName,
  benefit,
  masks,
  leads,
  namesOf,
  type Citizen,
  type State,
} from "./game.ts";
import { connect, snapshot, newSave, replay, type Save } from "./save.ts";

document.documentElement.lang = vi ? "vi" : "en";
document.title = t(
  "The Daily Misfortune • The Crooked Quarter",
  "Nhật Báo Xui Xẻo • Khu Phố Quanh Co",
);
document
  .querySelector(".close")!
  .setAttribute("aria-label", t("Close", "Đóng"));
const root = document.querySelector("main")!,
  modal = document.querySelector("dialog")!,
  file = document.querySelector("input")!;
root.textContent = t("Opening the morning edition…", "Đang mở số báo sáng…");
const photos = [ferry, inspector, clerk, smuggler];
let state: State,
  save: Save,
  db: IDBDatabase,
  rev = 0,
  busy = false;
const tag = (text: string) => `<span class="tag">${text}</span>`;
const button = (action: string, label: string, cls = "solid") =>
  `<button data-action="${action}" class="${cls}">${label}</button>`;
const ornament = "✦";
const actNames = [
  t("The deposition", "Lời khai"),
  t("The petition", "Đơn kiến nghị"),
  t("The last bell", "Hồi chuông cuối"),
];
const numerals = ["I", "II", "III"];
function portrait(c: Citizen) {
  const hue = (c.id * 73) % 360;
  return `<div class="portrait" style="--h:${hue}"><span aria-hidden="true">${c.name
    .split(" ")
    .map((v) => v[0])
    .slice(0, 2)
    .join(
      "",
    )}</span>${c.face >= 0 ? `<img src="${photos[c.face]}" alt="">` : ""}</div>`;
}
root.addEventListener(
  "error",
  (e) => {
    if (e.target instanceof HTMLImageElement) e.target.hidden = true;
  },
  true,
);
function listVoices(c: Citizen) {
  return c.dice.map((v) => voices[v]).join(" · ");
}
function headline() {
  const i = state.history.at(-1);
  return `<div class="headline"><img alt="${t("The passenger ferry crosses beneath the towers of the Crooked Quarter", "Phà chở khách lướt qua các tòa tháp ở Khu Phố Quanh Co")}" src="${map}"><div>${tag(i ? t("From the district", "Tin khu phố") : t("Special report", "Tin đặc biệt"))}<h2>${i?.title ?? t("Last call for the free ferry", "Chuyến phà miễn phí cuối cùng")}</h2><p>${i?.body ?? issues[0].stakes}</p>${i ? `<p>${i.elsewhere} ${i.obituary}</p>` : ""}</div></div>`;
}
function paper() {
  return (
    headline() +
    `<div class="section"><i></i><h2>${t("Choose a life", "Chọn nhân vật")}</h2><i></i></div>
 <div class="roster">${state.roster
   .map((id) => {
     const c = state.people[id];
     return button(
       "play" + id,
       `${portrait(c)}<span class="bio">${tag(profession(state, c) + (c.played ? t(" · Returns", " · Trở lại") : ""))}<strong>${c.name}</strong><span class="aim">${objective(state, c)}</span><small>${listVoices(c)}</small><span class="pick">${t("Play as ", "Nhập vai ")}${c.name.split(" ")[0]} ›</span></span>`,
       "candidate",
     );
   })
   .join("")}</div>
 <p class="caption">${t("Three acts · One life · 10–15 min", "Ba hồi · Một cuộc đời · 10–15 phút")} &nbsp; ${ornament} &nbsp; ${t("The district remembers every choice.", "Khu phố ghi nhớ từng lựa chọn của bạn.")}</p>`
  );
}
function dice() {
  return `<div class="dice">${hero(state)
    .dice.map((v, i) => {
      const n = dieValue(state, i),
        spent = state.spent & (1 << i);
      return `<div class="die ${spent ? "spent" : ""} ${state.phase === "preview" && state.mask & (1 << i) ? "hot" : ""}"><b aria-hidden="true">${"⚀⚁⚂⚃⚄⚅"[n - 1]}</b><span>${voices[v]}<small>${spent ? t("Spent", "Đã dùng") : t("Roll ", "Điểm ") + n}</small></span></div>`;
    })
    .join("")}</div>`;
}
function mapScreen() {
  const s = state,
    q = issues[s.topic];
  return `<div class="mapScreen"><div class="map"><img src="${map}" alt="${t("Woodcut map of the district", "Bản đồ khắc gỗ của khu phố")}">${leads(
    s,
  )
    .map(
      (l, i) =>
        `<button class="pin" aria-label="${t("Visit ", "Đến ")}${places[l].name}" style="left:${places[l].x}%;top:${places[l].y}%" data-action="go${l}">${i + 1}</button>`,
    )
    .join("")}</div>
 <section>${tag(t("Act ", "Hồi ") + numerals[s.act] + t(" · Choose one lead", " · Chọn một đầu mối"))}<h2>${actNames[s.act]}</h2>
 <p>${s.act === 0 ? (s.history.length ? `${t("At present, ", "Hiện tại, ")}${q.owners[s.owners[s.topic]]}${t(" control the ", " đang kiểm soát ")}${q.thing}${t(". Your chance to intervene comes at the next hearing. A witness is missing.", ". Bạn có thể can thiệp tại phiên xử sắp tới. Một nhân chứng đã mất tích.")}` : q.stakes) : s.act === 1 ? `${t("The ink is barely dry. ", "Mực còn chưa khô. ")}${s.alternative ? t("The witness has gone into hiding. Get two people to vouch for a safe route.", "Nhân chứng đã trốn đi. Tìm hai người đứng ra bảo đảm đường đi an toàn.") : t("A petition must reach the council before the bells. Find someone willing to put a name beside yours.", "Đơn kiến nghị phải đến tay hội đồng trước khi chuông đổ. Hãy tìm người chịu ký tên bên cạnh bạn.")}` : t("The council is on the move. Reach it before sunset. You need three successful actions in all, including the last one.", "Hội đồng sắp rời đi. Hãy bắt kịp họ trước khi mặt trời lặn. Bạn cần thành công ít nhất ba lần, kể cả lượt cuối.")}</p>
 ${leads(s)
   .map((l, i) =>
     button(
       "go" + l,
       `<b>${i + 1}. ${places[l].name}</b><small>${i === 2 ? t("Meet the Lantern League", "Gặp Hội Đèn Lồng") : places[l].hook}</small>`,
       "choice",
     ),
   )
   .join("")}
 <small>${t("One visit, two encounters. The other lead will go cold.", "Chọn một nơi để chơi hai cảnh. Bạn sẽ bỏ lỡ các đầu mối khác.")}</small>${dice()}</section></div>`;
}
function sceneText() {
  const s = state,
    p = places[s.loc],
    q = issues[s.topic],
    person = s.people[s.contact];
  if (!s.step && s.act === 1 && s.loc === leads(s)[2])
    return `${t("A lantern swings outside ", "Một chiếc đèn lồng đung đưa trước ")}${p.name}${t(". Fifty strangers lift their coats to reveal the same paper badge. “We can get that petition heard,” says a girl at the front. “First get us ", ". Năm mươi người lạ vén áo, để lộ cùng một phù hiệu bằng giấy. Một cô gái đứng đầu lên tiếng. “Chúng tôi có thể đưa đơn lên hội đồng. Trước hết, hãy mang về đây ")}${p.object}.”`;
  const prior = s.secrets.findLast(
    (x) => x.to === s.actor || x.from === s.actor,
  );
  if (!s.step && !s.act && s.topic === 0 && s.history.length && s.loc === 5)
    return t(
      "The guild has chained the ferry to the pier. Beneath it sits a skiff just big enough for three. The price of passage is one good lie. A brass dispatch box lies in the bilge.",
      "Thương hội đã xích phà vào bến. Phía dưới có một chiếc xuồng vừa đủ ba người. Giá qua sông là một lời nói dối đủ khéo. Dưới đáy xuồng có một hòm công văn bằng đồng.",
    );
  if (!s.step && !s.act && s.topic === 0 && s.history.length && s.loc === 4)
    return t(
      "The ferry crew won their charter. Now a prisoner claims he signed it from inside Salt Gaol. Your guild wants him to say so in public. The guard has a rifle aimed at the letter in his hand.",
      "Đội lái phà đã giành được giấy phép. Một tù nhân lại bảo chính mình ký giấy ấy trong Ngục Muối. Thương hội muốn anh ta công khai chuyện này. Lính gác đang chĩa súng vào lá thư trên tay anh.",
    );
  if (!s.step)
    return `${p.intro} ${s.act ? leadText[s.loc] : p.problem}${prior && s.act === 0 ? `<br><em>${t("You remember a private bargain — “", "Bạn nhớ lại một thỏa thuận kín — “")}${prior.fact}.”</em>` : ""}`;
  if (s.act === 0)
    return `${q.witness} ${person.name}${t(" watches from the doorway. A statement favors ", " đứng nhìn từ cửa. Lời khai sẽ có lợi cho ")}${q.owners[s.favored]}${t(". Silence favors ", ". Im lặng sẽ có lợi cho ")}${q.owners[s.favored === 1 ? 0 : 1]}.`;
  if (s.act === 1)
    return `${person.name}${t(" traces a finger down your petition. “Funny. They left just enough room for a name or a noose.” ", " đưa ngón tay lần theo từng dòng trên lá đơn. “Lạ thật. Họ chừa đúng chỗ cho một chữ ký hoặc một cái thòng lọng.” ")}${s.alternative ? t("The witness is waiting by a side door.", "Nhân chứng đang chờ ở cửa hông.") : t("A bailiff is taking down the names of everyone who signs.", "Một quan sai đang ghi tên từng người ký đơn.")}`;
  return `${q.ending} ${s.alternative ? t("The witness reaches for you.", "Nhân chứng đưa tay về phía bạn.") : ""}${t(" You have ", " Số lần thành công: ")}${s.marks}${t(" of 3 successes. ", "/3 lần. ")}${s.owners[s.topic] !== s.favored && !s.alternative ? t("The first ruling still blocks your goal.", "Phán quyết đầu tiên vẫn ngăn bạn đạt mục tiêu.") : s.marks < 2 ? t("Too few to win, but your final choice still matters.", "Không đủ để thắng, nhưng lựa chọn cuối vẫn quan trọng.") : t("One last success will secure your goal.", "Thành công thêm lần nữa là bạn đạt mục tiêu.")}`;
}
function actionLabel(m: number) {
  const s = state,
    p = preview(s, m);
  if (!s.step && !s.act && s.topic === 0 && s.history.length && !p.pair) {
    if (s.loc === 5 && hero(s).job === 3)
      return [
        t("Plot a route below the bridge", "Vạch lộ trình dưới cầu"),
        t("Recruit a stranded family", "Rủ gia đình mắc kẹt đi cùng"),
        t("Slip the mooring", "Tháo dây neo"),
        t("Hire a contraband skiff", "Thuê xuồng buôn lậu"),
        t("Defy the guild blockade", "Phá vòng vây của Thương hội"),
        t("Summon the fog", "Gọi sương mù"),
        t("Launch a free flotilla", "Lập đội thuyền miễn phí"),
      ][p.voice];
    if (s.loc === 4 && hero(s).job === 1)
      return [
        t("Audit the manifest", "Kiểm tra sổ hàng"),
        t("Hear a jailed captain", "Nghe thuyền trưởng bị giam kể chuyện"),
        t("Run the blockade", "Vượt chốt phong tỏa"),
        t("Buy a prisoner’s silence", "Mua sự im lặng của tù nhân"),
        t("Subpoena the warden", "Triệu tập quản ngục"),
        t("File a ghost claim", "Kiện thay một hồn ma"),
        t("Petition the guards", "Gửi kiến nghị cho lính gác"),
      ][p.voice];
  }
  if (!s.step || p.pair) return p.label;
  return [
    [
      t("Check the dates", "Đối chiếu ngày tháng"),
      t("Win the witness’s trust", "Lấy lòng tin của nhân chứng"),
      t("Guard the stand", "Bảo vệ bục nhân chứng"),
      t("Pay for testimony", "Mua lời khai"),
      t("Call the court to order", "Yêu cầu tòa giữ trật tự"),
      t("Swear on a ghost", "Thề trước vong hồn"),
      t("Pack the gallery", "Huy động người dự khán"),
    ],
    [
      t("Cite precedent", "Viện dẫn tiền lệ"),
      t("Offer protection", "Hứa bảo vệ"),
      t("Hide the signatories", "Giấu tên người ký"),
      t("Buy a signature", "Mua chữ ký"),
      t("Lead by example", "Đứng ra làm gương"),
      t("Invoke an omen", "Viện điềm báo"),
      t("Pass the petition", "Chuyền tay lá đơn"),
    ],
    [
      t("Challenge the verdict", "Phản đối phán quyết"),
      t("Plead your case", "Trình bày lý lẽ"),
      t("Force the gate", "Phá cổng"),
      t("Bribe the chair", "Hối lộ chủ tọa"),
      t("Claim the floor", "Giành quyền phát biểu"),
      t("Summon a dead juror", "Gọi hồn bồi thẩm viên"),
      t("Call a strike", "Kêu gọi đình công"),
    ],
  ][s.act][p.voice];
}
function scene() {
  const s = state,
    p = preview(s, s.mask || 1),
    c = hero(s),
    loc = places[s.loc];
  if (s.phase === "result")
    return `${tag(s.dead ? t("A life ends", "Một đời khép lại") : s.refused ? t("Attempt declined", "Đã từ chối") : tier[p.rank])}<h2>${actionLabel(s.mask)}</h2><p>${s.result}</p>${button("continue", s.dead ? t("Read the verdict", "Xem phán quyết") : s.step ? (s.act === 2 ? t("Choose your legacy", "Chọn di sản") : t("Choose a trait", "Chọn đặc tính")) : t("Continue to the next encounter", "Sang cảnh tiếp theo"))}`;
  if (s.phase === "preview") {
    const bonus = p.sum - p.raw;
    return `${tag(tier[p.rank] + " · " + p.raw + (bonus ? " + " + bonus + t(" bonus", " điểm thưởng") : ""))}<h2>${actionLabel(s.mask)}</h2>
  <p>${s.step ? [t("Secure testimony for ", "Lấy lời khai có lợi cho ") + issues[s.topic].owners[s.favored], t("Win a signature and district support", "Có thêm một chữ ký và sự ủng hộ của khu phố"), t("Carry the final motion", "Thông qua đề nghị cuối cùng")][s.act] : t("Secure ", "Lấy được ") + loc.object}. ${p.impact ? `<strong>${p.impact}.</strong>${t(" Gain one support.", " Nhận một điểm ủng hộ.")}` : ""} ${p.rank === 3 ? t("Gain a favor and extra support.", "Nhận một ân huệ và thêm một điểm ủng hộ.") : ""}</p>
  ${p.rank < 2 ? `<div class="price">${tag(p.danger ? t("Permanent death", "Chết vĩnh viễn") : t("The bargain", "Cái giá phải trả"))}<p>${p.price}. ${p.danger ? t("Your character will die. This cannot be undone.", "Nhân vật của bạn sẽ chết. Không thể hoàn tác.") : vi ? `Bạn sẽ nợ ${s.people[s.contact].name} ${2 - p.rank} ân huệ.` : `You will owe ${s.people[s.contact].name} ${2 - p.rank} favor${p.rank ? "" : "s"}.`}</p></div>` : ""}
  <div class="actions">${button("pay", p.danger ? t("Sacrifice my life", "Hy sinh tính mạng") : p.rank < 2 ? t("Accept the cost", "Chấp nhận trả giá") : t("Commit dice", "Dùng xúc xắc"), p.danger ? "solid red" : "solid")}${p.rank < 2 ? button("refuse", t("Spend dice & fail instead", "Từ chối, vẫn mất xúc xắc"), "outline") : ""}${button("back", t("Go back", "Quay lại"), "link")}</div>`;
  }
  const speaker = c.dice.find((_, i) => !(s.spent & (1 << i)))!;
  return `${tag(t("Encounter ", "Cảnh ") + (s.step + 1) + t(" of 2 · ", "/2 · ") + loc.name)}<h2>${s.step ? [t("A reluctant witness", "Nhân chứng bất đắc dĩ"), t("The second signature", "Chữ ký thứ hai"), t("The vote", "Cuộc bỏ phiếu")][s.act] : loc.name}</h2>
 <p>${sceneText()}</p><blockquote><b>${voices[speaker]}</b> “${lines[speaker][(s.act + s.step + s.history.length) % 3]}”</blockquote>
 <small>${s.step ? t("Last spend this act.", "Đây là lượt cuối của hồi này.") : `${t("Save a die for ", "Để dành một viên xúc xắc cho ")}${[t("a witness", "nhân chứng"), t("a petition", "đơn kiến nghị"), t("the final vote", "cuộc bỏ phiếu cuối cùng")][s.act]}.`}${t(" Select an action to preview it.", " Chọn hành động để xem trước kết quả.")}</small>
 <div class="options">${masks(s)
   .map((m) => {
     const a = preview(s, m);
     return button(
       "use" + m,
       `<small>${namesOf(s, m)
         .map((v) => voices[v])
         .join(
           " + ",
         )} · ${a.sum}</small><b>${actionLabel(m)}</b><span class="rank r${a.rank}">${a.danger ? t("Lethal bargain", "Đổi bằng mạng sống") : tier[a.rank]}</span>`,
       "choice",
     );
   })
   .join("")}</div>`;
}
function traits() {
  const s = state,
    last = s.act === 2,
    c = hero(s);
  return `${tag(t("Act ", "Hồi ") + numerals[s.act] + t(" complete", " đã kết thúc"))}<h2>${last ? t("What survives you?", "Bạn để lại điều gì?") : t("What did you learn?", "Bạn học được gì?")}</h2>
 <p>${last ? `${s.won ? t("You achieved your goal.", "Bạn đã đạt mục tiêu.") : t("The petition failed.", "Đơn kiến nghị bị bác.")}${t(" Choose what drives ", " Hãy chọn điều sẽ dẫn dắt ")}${c.name}${t(" after you leave.", " sau khi bạn rời đi.")}` : t("Keep one trait inspired by your actions. It follows you into the district.", "Chọn một đặc tính từ những việc bạn vừa làm. Nhân vật sẽ giữ đặc tính này sau khi lượt chơi kết thúc.")}</p>
 ${s.act === 0 ? `<aside>${s.alternative ? t("You’ve changed your goal.", "Bạn đã đổi mục tiêu.") : s.owners[s.topic] !== s.favored ? t("The ruling went against you. Switch goals to keep a chance of victory.", "Phán quyết bất lợi cho bạn. Hãy đổi mục tiêu để còn cơ hội thắng.") : t("The witness asks for your protection. You may change goals.", "Nhân chứng nhờ bạn bảo vệ. Bạn có thể đổi mục tiêu.")} ${button("switch", s.alternative ? t("Return to “", "Quay lại mục tiêu “") + objective(s, c) + "”" : t("Change goal to “", "Đổi mục tiêu thành “") + alternate(s) + "”", "link")}</aside>` : ""}
 ${(last ? motives : offers(s)).map((x, i) => button("take" + i, `<b>${last ? x : traitName(+x)}</b><small>${last ? motiveText[i] : benefit(+x)}</small>`, "choice")).join("")}`;
}
function ending() {
  const s = state,
    i = s.history.at(-1)!;
  return `${tag((s.won ? t("Victory", "Chiến thắng") : t("Defeat", "Thất bại")) + " · " + (s.dead ? t("Permanent death", "Chết vĩnh viễn") : t("Survived", "Sống sót")))}<h2>${i.title}</h2><p>${i.body}</p><p>${i.elsewhere}</p><blockquote>${s.dead ? i.obituary : t("Legacy · ", "Di sản · ") + i.legacy + ". " + motiveText[hero(s).legacy]}</blockquote>
 <small>${s.unlocks.length ? t("District unlocks · ", "Đã mở khóa · ") + s.unlocks.map(unlockName).join(" · ") : ""}</small>${button("paper", t("Read the next edition ›", "Đọc số báo tiếp theo ›"))}`;
}
function render() {
  const s = state,
    c = hero(s),
    front = s.phase === "paper";
  root.innerHTML = `<header><div>${tag(t("The Crooked Quarter", "Khu Phố Quanh Co"))}<small>${t("Edition № ", "Số báo ")}${String(s.history.length + 1).padStart(3, "0")}</small></div><h1>${t("The Daily Misfortune", "Nhật Báo Xui Xẻo")}</h1>
 <nav>${button("language", vi ? "English" : "Tiếng Việt", "language")}${button("help", t("Rules", "Cách chơi"), "link")}${button("history", t("Archive", "Báo cũ"), "link")}${button("save", t("Save", "Lưu"), "link")}</nav></header>
 ${
   front
     ? paper()
     : `<div class="objective">${tag(t("Act ", "Hồi ") + numerals[s.act])}<strong>${s.aim}</strong><span>${s.marks}${t(" successes · ", " lần thành công · ")}${s.support}${t(" support", " điểm ủng hộ")}</span></div>
 ${s.phase === "map" ? mapScreen() : `<div class="spread"><aside class="player">${portrait(c)}<h3>${c.name}</h3>${tag(profession(s, c))}${s.phase !== "end" ? dice() : ""}<small>${c.traits.map(traitName).join(" · ")} ${c.favors ? t(" · Favors ", " · Ân huệ ") + c.favors : ""}</small></aside><section>${s.phase === "trait" ? traits() : s.phase === "end" ? ending() : scene()}</section></div>`}`
 }
 <footer>${ornament} &nbsp;${t(" The Crooked Quarter ", " Khu Phố Quanh Co ")}&nbsp; ${ornament}</footer>`;
  root.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function open(title: string, body: string) {
  document.querySelector("#modal")!.innerHTML =
    `<h2 id="heading">${title}</h2>${body}`;
  modal.showModal();
}
function utility(key: string) {
  if (key === "help")
    open(
      t("Rules of the river", "Luật chơi"),
      vi
        ? `<p>Mỗi lượt chơi gồm ba hồi. Mỗi hồi, bạn chọn một địa điểm và dùng ba viên xúc xắc cho hai cảnh. Chọn hành động để xem trước kết quả rồi mới quyết định.</p><p>Dùng một viên để giải quyết việc trước mắt. Ghép hai viên để thay đổi khu phố và nhận điểm ủng hộ. Có ít nhất 2 điểm ủng hộ, bạn được cộng 1 điểm ở lượt cuối.</p><p>Với một viên, bạn cần ít nhất 4 điểm để thành công mà không phải trả giá. Với hai viên, bạn cần tổng 7 điểm. Gieo được 6 hoặc tổng từ 11 trở lên là xuất sắc, được thêm một ân huệ và một điểm ủng hộ.</p><p>Nếu điểm thấp, bạn có thể trả giá để thành công. Từ chối thì hành động thất bại và bạn vẫn mất số xúc xắc đã chọn.</p><p>Để thắng, hãy lấy lời khai ở hồi I hoặc đổi mục tiêu. Bạn cần thành công ít nhất ba lần, trong đó có cuộc bỏ phiếu cuối cùng. Bạn vẫn có thể thắng dù phải hy sinh tính mạng.</p><p>Chọn đặc tính giữa các hồi. Người sống sót sẽ theo đuổi di sản bạn chọn. Sau mỗi lượt chơi, khu phố thay đổi một lần. Mở Báo cũ để xem lại.</p>`
        : `<p>Choose a citizen for three acts. Pick one location per act. Spend three rolled dice across its two scenes. Choose an action to see the exact cost before committing.</p><p>One die solves the immediate problem. Pairs change the district and earn support. Two support grant +1 on the last action. An extraordinary roll earns a favor and support too.</p><p>For a clean result, reach 4 with one die or 7 with two. A 6 or paired 11+ is extraordinary. Lower rolls offer a bargain. Refusing spends the dice and fails that attempt.</p><p>Win the testimony in act I or switch goals. Win at least three actions including the final vote. A lethal bargain can win the case and end your life. Choose traits between acts. Survivors pursue their legacy after the run.</p><p>Each ending advances the city once. Check the archive for past editions.</p>`,
    );
  if (key === "history")
    open(
      t("District archive", "Báo cũ và tình hình khu phố"),
      `<p>${factions.map((f, i) => f + " · " + state.power[i]).join(" / ")}</p>${issues.map((q, i) => `<small>${q.thing} — ${q.owners[state.owners[i]]}</small>`).join("")}<p>${state.unlocks.map(unlockName).join(" · ")}</p>${
        state.history
          .map(
            (n, i) =>
              `<article>${tag(t("Edition ", "Số ") + (i + 2))}<h3>${n.title}</h3>${n.body} ${n.elsewhere} ${n.obituary}</article>`,
          )
          .reverse()
          .join("") ||
        t(
          "Your first story is still being written.",
          "Câu chuyện đầu tiên của bạn vẫn đang được viết.",
        )
      }`,
    );
  if (key === "save")
    open(
      t("District records", "Dữ liệu khu phố"),
      `<p>${t("Choices save automatically in this browser. Download a copy before clearing site data.", "Trình duyệt tự động lưu từng lựa chọn. Hãy tải bản sao lưu trước khi xóa dữ liệu trang web.")}</p><div class="actions">${button("export", t("Export backup", "Tải bản sao lưu"))}${button("import", t("Import backup", "Khôi phục từ tệp"), "outline")}${button("reset", t("New district", "Tạo khu phố mới"), "link")}</div>`,
    );
  if (key === "export") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(save)], { type: "application/json" }),
    );
    a.download = "crooked-quarter.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  if (key === "import") file.click();
  if (
    key === "reset" &&
    confirm(
      t(
        "Replace this district and its history? Export a backup first to keep it.",
        "Thay khu phố hiện tại và toàn bộ lịch sử? Hãy tải bản sao lưu trước nếu muốn giữ lại.",
      ),
    )
  )
    void commit("", newSave());
}
function warn(error: unknown) {
  document.querySelector("#notice")!.textContent = String(error);
}
async function commit(command: string, imported?: Save) {
  if (busy) return;
  busy = true;
  try {
    const next = imported
      ? replay(imported)
      : {
          state: structuredClone(state),
          save: { ...save, actions: [...save.actions, command] },
        };
    if (!imported) act(next.state, command);
    const result = await snapshot(db, rev, next.save);
    rev = result!.rev;
    state = next.state;
    save = next.save;
    warn("");
    modal.close();
    render();
  } catch (e) {
    modal.close();
    warn(
      t(
        "Unable to save. Check storage or reload if another tab is open.",
        "Không thể lưu. Hãy kiểm tra bộ nhớ hoặc tải lại nếu bạn đang chơi ở thẻ khác.",
      ),
    );
  } finally {
    busy = false;
  }
}
document.addEventListener("click", (e) => {
  const key = (e.target as Element).closest("button")?.dataset.action;
  if (!key || busy) return;
  if (key === "language") {
    try {
      localStorage.setItem("misfortune-language", vi ? "en" : "vi");
      location.reload();
    } catch {
      warn(
        t(
          "Allow site storage to change languages.",
          "Hãy cho phép lưu dữ liệu trang web để đổi ngôn ngữ.",
        ),
      );
    }
    return;
  }
  if (["save", "help", "history", "export", "import", "reset"].includes(key))
    utility(key);
  else void commit(key);
});
file.onchange = async () => {
  const f = file.files?.[0];
  if (!f) return;
  file.value = "";
  try {
    if (f.size > 2000000) throw Error("File too large");
    const restored = replay(JSON.parse(await f.text()));
    if (
      confirm(
        t(
          "Replace this district with your backup?",
          "Thay khu phố này bằng dữ liệu trong bản sao lưu?",
        ),
      )
    )
      await commit("", restored.save);
  } catch {
    modal.close();
    warn(
      t(
        "Invalid or unsupported backup. Your district is unchanged.",
        "Tệp sao lưu không hợp lệ hoặc không được hỗ trợ. Khu phố vẫn được giữ nguyên.",
      ),
    );
  }
};
async function init() {
  db = await connect();
  const current = await snapshot(db);
  rev = current?.rev ?? 0;
  const loaded = replay(current?.save ?? newSave());
  state = loaded.state;
  save = loaded.save;
  render();
}
init().catch((e) => {
  root.textContent = t(
    "Could not open your saved district. Enable site storage and reload.",
    "Không mở được khu phố đã lưu. Hãy cho phép trang web lưu dữ liệu rồi tải lại.",
  );
});
