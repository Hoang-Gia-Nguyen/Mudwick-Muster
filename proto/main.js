import { beginChronicle, chronicles, progress } from "./engine/chronicle.js";
import { dossier, lines, tracker, visualNovel } from "./novel.js";
import { splash, setDouble } from "./ultimate.js";
import { icon } from "./icons.js";
import { townMap, placeNames } from "./town-map.js";
import { previewTownEvent, settleTownEvent } from "./engine/town.js";
import { board, chapter, sideLog } from "./board.js";
import { confetti } from "./scene.js";
import { accept, notify, placeOf } from "./engine/petition.js";
import { decide } from "./engine/stories.js";
import { draw, recruit } from "./engine/party.js";
import { CHARACTERS, CLASSES, ROLES, UNLOCK_HINT, FOES, FORMATIONS, TOWN, ITEMS, RELICS, MAX_RELICS, matches, STATUS } from "./data.js";
import { buildSetup, simulate, firstTargets, foeAims, rangeTiles, describeShape, attackRange } from "./sim.js";
import { surroundings, encounterIntro, animateStep, fieldGuide, floorMap, visible, visibleEnemy } from "./crawl.js";
import { genFloor, exploredRoute, W, H, sightRadius, reveal, monsterTurn, touching } from "./delve.js";
import { turned, stageHtml, tilesSvg, aimsSvg, fitStage, Replay, preload, preloadFoes, preloadScenes, token } from "./stage.js";
import { kw, hooks, setLang, label } from "./kw.js";
import { REGIONS, lastFloor, regionOf } from "./engine/regions.js";
import { worldMap, triumph, crossroads, ascended, canAdvance, rank, guardianName } from "./screens.js";
import { levelAt, battleXp, arenaXp, joinLevel, catchUp, CATCH_UP } from "./engine/levels.js";
import { arenaLevel, cupBattle, practice, winMatch } from "./engine/cup.js";
import { ledgerButton, ledgerPage, nextUp } from "./ledger-ui.js";
import { cupCard, cupRecord, cupResult, houseRule, teamName } from "./cup-ui.js";
import { checkOption, checkRule, checkSum, tumble } from "./checks-ui.js";
import { testers, attempt, LESSON } from "./engine/checks.js";
import { falls, recordFall, fallScript, leaveGift, openGift, standOf } from "./engine/falls.js";
import { fallScene, fallCard, giftResult } from "./falls-ui.js";
import { shareWin, agree, habitsIn, talkOf } from "./engine/bonds.js";
import { bondStrip, bondScene, bondNews, habitResult, habitLine } from "./bonds-ui.js";
import { GIFTS } from "./content/story/falls.js";
import { threats, threatLine, leaderAdvice, recap, whyBox, bossCard, foeSkills } from "./insight.js";
import { localize } from "./locale.js";
import { recordBeasts, errandJourney, errandExpedition, helps } from "./engine/errands.js";
import { errandLetter, errandScene, errandLines, newPages, beastBook, beastLink } from "./errands-ui.js";
import { saga, advance, chapter as sagaChapter, meeting, regionOpen, startJourney, startExpedition } from "./engine/saga.js";
import { sceneOf, taleOf, previewTale, settleTale } from "./engine/tales.js";
import { sagaBanner, frontPage, sagaScript, sagaScene, sagaResult, taleCard, taleResult, scrapbook, gainText } from "./saga-ui.js";
import { WORDS, translateLog } from "./content/vi/words.js";
import { music, sfx, configure, nowPlaying } from "./audio.js";

import { load, save as persist } from "./engine/save.js";
import { pack, unpack, replaceSave, bringBack, TRIAL } from "./engine/transfer.js";
import { transferScreen, compareScreen } from "./transfer-ui.js";
const $ = s => document.querySelector(s), app = $("#app"), dlg = $("#dlg"), dlgbody = $("#dlgbody");
// Motion follows the device until the player picks for this game. Style sheets read the "still" class.
const deviceStill = matchMedia("(prefers-reduced-motion: reduce)");
let reduced = deviceStill.matches;
function applyMotion() {
  const pick=S.settings.motion;
  reduced = pick==="full" ? false : pick==="less" ? true : deviceStill.matches;
  document.documentElement.classList.toggle("still",reduced);
  if(replay) replay.reduced=reduced;
}
deviceStill.addEventListener("change",()=>{ applyMotion(); if(ui.screen==="title") render(); });

const hash = str => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
let S;
// A save that was just brought in from a code and does not open gives way to the one it replaced.
const undoTrial=()=>{ if(!sessionStorage.getItem(TRIAL)) return false; sessionStorage.removeItem(TRIAL); if(!bringBack()) localStorage.removeItem("dm2"); location.reload(); return true; };
try { S=load(); }
catch {
  undoTrial();
  app.textContent="This save could not be opened. Your original data is unchanged. Try a browser with local storage enabled or a compatible version of Mudwick.";
  throw Error("Unable to open dm2");
}
const save=()=>{
  try { persist(S); }
  catch { ui.notice=tr("Storage full or unavailable. Progress is only in memory.","Không thể lưu. Tiến trình chỉ còn trong bộ nhớ."); }
};
setLang(S.settings.lang); localize(S.settings.lang);
const tr = (en, vi) => (S.settings.lang === "vi" ? vi : en);
// Fixed rules text (foes, relics, notes) is looked up by its English original.
const t = text => (S.settings.lang === "vi" ? WORDS[text] ?? text : text);
configure(S.settings);
let ui = { screen:"title", sel:null, notice:"", battle:null };
const J = () => S.J;
const isNight = () => J().watch % 2 === 1;
const live = () => [J().main, ...J().party];
const lvl = k => levelAt(J().xp[k] ?? 0);
const region = () => REGIONS[regionOf(J())];
const hpOf = k => J().hp[k] ?? 1;
const C = k => CHARACTERS[k];
const chip = k => `<span class="chip" style="background:${CLASSES[C(k).cls].color}44">${CLASSES[C(k).cls].glyph} ${label(C(k).cls)}</span><span class="chip role">${ROLES[C(k).role]} ${label(C(k).role)}</span>`;
const face = k => `<span class="mini">${token(k,"100%",J()?.xp && lvl(k)>=10 ? S.advances?.[k] : undefined)}</span>`;
const toast = m => { ui.notice = m; render(); };
// Returns a line to show when something the party did completes the tracked recruit deed.
const deed = kind => {
  const id=notify(S,kind);
  return id ? tr(`◆ Quest updated: ${C(id).name} is impressed. Go finish the story.`,`◆ Nhiệm vụ cập nhật: ${C(id).name} đã bị thuyết phục. Đi kết thúc câu chuyện nhé.`) : "";
};
// The town map first: it is the next thing a player sees. Battle poses follow once it is in.
preloadScenes(J() && !J().over && isNight() ? "dusk" : "town").then(preload);

// ---------- Journey ----------
function newJourney(daily = null) {
  S.seed = ((S.seed * 1664525 + 1013904223) >>> 0) | 1;
  S.J = { daily, seed: daily ? hash(daily) : S.seed, stories:{}, offers: [], main: null, party: [], bench: [], cands: [], deceased: [], watch: 0, loc: "town", node: "tavern", prev: "tavern", done: {}, items: [], flags: {}, hp: {}, xp: {}, curve: 2, styles: {}, relics: [], delve: null, over: null, log: [], reissued: S.pendingReissue ?? [] };
  S.pendingReissue = [];
  J().offers = draw(S); ui = { screen: "pick", sel: null, notice: "", battle: null }; save(); render();
}
function pickMain(k) {
  const j = J(); if(j.main || !j.offers.includes(k))return; j.main = k; beginChronicle(S); const c = draw(S,k); startJourney(S,hash(j.seed+":gift")); const gift=openGift(S,hash(j.seed+":keepsake")); errandJourney(S,hash(j.seed+":legacy"));
  if(j.startXp) for(const id of Object.keys(CHARACTERS)) j.xp[id]=j.startXp;
  j.cands = c.map((x, i) => ({ key: x, at: i < 2 ? "tavern" : "ferry" }));
  ui.screen = "town"; ui.sel = "tavern"; if(gift) ui.notice=`✦ ${tr("Left for you","Quà để lại")}: ${tr(...GIFTS[gift].label)}`; save(); render();
}
function finishJourney(win, how, why = null) {
  const j = J(); if (j.over) return; j.over = { win, how, why, epitaph: null }; delete j.encounter;
  if (!win) { S.wary.push(j.main); recordFall(S,ui.battle?.foes??[],j.route==="crypt"?"inspector":region().art?"expedition":j.delve?.region??"marsh"); }
  j.deceased.forEach(k => { if (!S.wary.includes(k) && k !== "journeyman") S.wary.push(k); });
  S.pendingReissue = [...(!win ? [j.main] : []), ...j.deceased.filter(k => k !== "journeyman")];
  const told=win && advance(S,"region",REGIONS[j.route] ? j.route : "marsh");
  S.history.push({ daily:j.daily, score:score(j), route:j.route, n: ++S.journeys, main: j.main, win, how }); ui.screen = "end"; dlg.open && dlg.close(); save(); render();
  if(j.personal?.stage===4) openNovel();
  else if(told && !reduced) openSaga();
}

// ---------- chrome ----------
function nav() {
  const j = J(), set = S.settings, home = ui.screen === "title", playing = ui.screen === "battle";
  document.body.dataset.screen = ui.screen;
  document.body.classList.toggle("marsh", Boolean(j?.delve && !home));
  document.body.classList.toggle("regret", Boolean(j?.delve && !home && regionOf(j)==="regret"));
  document.body.classList.toggle("press", Boolean(j?.delve && !home && regionOf(j)==="press"));
  const background=j?.delve && !home && region().art;
  document.body.classList.toggle("side-trip",!!background);
  document.body.style.setProperty("--expedition",background ? `url(${new URL(background,document.baseURI).href})` : "");
  setDouble(j?.main);
  const away=j?.delve, crypt=away && regionOf(j)!=="marsh";
  music(home||ui.screen==="pick" ? "title" : ui.screen==="battle"||ui.screen==="setup" ? (ui.battle.foes.some(f=>FOES[f].boss)?"boss":"battle") : ui.screen==="end" ? "story" : crypt ? "crypt" : away ? "marsh" : "town");
  document.documentElement.lang = set.lang;
  $("#nav").innerHTML = (j?.main && !home && !j.over ? `<span>${icon(isNight()?"moon":"sun")} ${isNight() ? tr("Night","Đêm") : tr("Day","Ngày")} · ${1+Math.floor(j.watch/2)}</span>` : "") +
    (playing ? "" : `${!home ? `<button data-act="home">${tr("Menu","Menu")}</button>` : ""}
     <button data-act="guide">${tr("How to play","Cách chơi")}</button>
     <select id="lang" aria-label="${tr("Language","Ngôn ngữ")}"><option value="en" ${set.lang==="en"?"selected":""}>EN</option><option value="vi" ${set.lang==="vi"?"selected":""}>VI</option></select>
     <button data-act="settings" aria-label="${tr("Settings","Cài đặt")}">${icon("settings")}</button>`);
}
function render() {
  if(ui.screen!=="delve" && trip) clearPath();
  const changed = document.body.dataset.screen !== ui.screen;
  nav(); document.body.classList.toggle("night", !!J()?.main && (isNight() || !!ui.battle?.dark && ["setup","battle"].includes(ui.screen)));
  ({ title, pick, town: townScreen, delve: delveScreen, setup, battle: battleScreen, end: endScreen, reward, route })[ui.screen]();
  if (ui.notice) { const n = document.createElement("div"); n.className = "card note"; n.setAttribute("role", "status"); n.innerHTML = kw(ui.notice); app.prepend(n); }
  if (changed) { window.scrollTo(0, 0); app.focus({preventScroll:true}); }
}
const edicts = ["fog","rush","festival"];
const edict = date => date && edicts[Math.floor(Date.parse(date)/86400000)%edicts.length];
const edictText = date => ({
  fog:tr("Thick fog · sight −1, minimum 1","Sương dày · nhìn gần hơn 1 ô"),
  rush:tr("Ambush · enemies start with +20 charge","Phục kích · địch được ra tay sớm hơn"),
  festival:tr("Festival · party starts with +25 ultimate gauge","Lễ hội · cả đội vào trận với sẵn 25 điểm tuyệt chiêu")
})[edict(date)];
const today = () => new Date().toISOString().slice(0,10);
const score = j => Math.max(0, (j.over?.win ? 1000 : 0) + (j.kills || 0)*80 + (j.route==="crypt" && j.over?.win ? 350 : 0) + (j.over?.win ? REGIONS[j.route]?.bonus ?? 0 : 0) + (j.wins || 0)*500 + (j.rescued ? 250 : 0) - (j.steps || 0)*2 - j.watch*5);
function title() {
  const active = J() && !J().over;
  const best = Math.max(0,...S.history.filter(h=>h.daily===today()).map(h=>h.score));
  app.innerHTML = `<section class="cover">
    <div class="sparks" aria-hidden="true">${Array.from({length:28},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${i*.76}s;animation-duration:${6+i%7}s"></i>`).join("")}</div>
    <div class="menu"><div class="edition">✦　${tr("The Daily Misfortune","Vận Rủi Hằng Ngày")}　✦</div>
    <h2>Mudwick<br><span>Muster</span></h2>
    <p>${tr("Three unlikely heroes. One unpaid toll.","Ba anh hùng bất đắc dĩ. Một món nợ qua cầu.")}</p>
    <button class="primary" data-act="${active?"continue":"newjourney"}">${active?tr("Continue","Chơi tiếp"):tr("Start journey","Bắt đầu")}　◆</button>
    ${active?`<button data-act="newjourney">${tr("New journey","Hành trình mới")}</button>`:""}
    <button data-act="daily">${tr("Daily challenge","Thử thách ngày")} <small>${best || today().slice(5)}</small></button>
    <button data-act="book">${tr("Heroes & records","Nhân vật và kỷ lục")}</button>
    ${!J() && !S.journeys?`<button data-act="transfer">⇄ ${tr("Continue from another device","Chơi tiếp từ máy khác")}</button>`:""}
    ${deviceStill.matches && !S.settings.motion?`<p class="still-note">${tr("This device asks for less motion, so animations are off.","Máy bạn đang bật Giảm chuyển động nên hoạt họa đang tắt.")} <button data-act="motionon">${tr("Turn on in the game","Bật trong game")}</button></p>`:""}</div></section>`;
}
function info(html) {
  dlgbody.innerHTML = html + `<p><button class="primary" data-act="closedlg">${tr("Close","Đóng")}</button></p>`;
  dlg.showModal();
}
function guide() {
  info(`<h2>${tr("Cross the marsh","Vượt đầm lầy")}</h2><ol>
  <li>${tr("Pick a leader. Hire two free allies at the tavern. If the leader falls the journey ends. Once per battle the leader gets a second wind while a friend is still standing.","Chọn đội trưởng rồi tuyển hai đồng đội miễn phí ở quán rượu. Đội trưởng gục là hết hành trình. Mỗi trận đội trưởng được gượng dậy một lần, nếu còn đồng đội đứng vững.")}</li>
  <li>${tr("★ is the main story: three chapters about a newspaper that prints bad news before it happens. It is kept even when a journey ends. Tap its banner and you go straight to the next step.","★ là cốt truyện chính: ba chương về tờ báo in tin xấu trước khi nó xảy ra. Tiến độ được giữ kể cả khi hành trình kết thúc. Chạm vào bảng ★ để tới thẳng việc tiếp theo.")}</li>
  <li>${tr("✦ is your leader’s own story, different for each leader. ◆ is a guild quest line in 3 steps: meet a hero, prove yourself, finish their story to unlock them for good. Finished friends also vouch for you in the main story. ☾ Losing opens a story of its own, with a gift for the next journey. ♥ Heroes who win together grow closer: let them talk, then pick a habit they use in battle.","✦ là chuyện riêng của đội trưởng, mỗi người một chuyện. ◆ là nhiệm vụ hội gồm 3 bước: gặp nhân vật, lập công, kết thúc câu chuyện để mở khóa họ vĩnh viễn. Những người bạn này còn làm chứng cho bạn trong cốt truyện chính. ☾ là chuyện chỉ mở ra khi bạn thua, kèm một món quà cho hành trình sau. ♥ Ai hay thắng trận cùng nhau sẽ thân nhau hơn: cho họ nói chuyện rồi chọn một thói quen phối hợp khi đánh.")}</li>
  <li>${tr(`🎲 In a dice check you choose who tries: trade and level both add to the roll. Practise in the Arena: nobody is lost there, and it teaches up to level ${arenaLevel(S)}. Pick a style, tap a hero then a tile to move. Red lines show who the enemy is aiming at. Battles play automatically. The inn heals everyone.`,`🎲 Khi phải tung xúc xắc, bạn chọn ai thử: nghề hợp và cấp cao sẽ được cộng điểm. Đấu thử ở Đấu trường: thua cũng không mất ai, luyện được tới cấp ${arenaLevel(S)}. Chọn lối đánh, chạm nhân vật rồi chạm ô để dời chỗ. Đường đỏ cho biết địch nhắm vào ai. Trận đấu tự diễn ra. Nhà trọ hồi máu cho cả đội.`)}</li>
  <li>${tr("Enter Moat Marsh. Tap adjacent paths or use arrow keys. Find the stairs on the right. Keys open locks. The fountain heals once.","Vào Đầm lầy. Chạm ô bên cạnh hoặc dùng phím mũi tên. Tìm cầu thang ở phía bên phải. Nhặt chìa khóa để mở cửa sắt. Đài phun nước hồi máu một lần.")}</li>
  <li>${tr("Win fights to level up. At level 10 a hero Advances: choose one of two callings, for good. The gate also leads to the Crypt of Mild Regret, a harder three-floor region.","Thắng trận để lên cấp. Đạt cấp 10, nhân vật được Thăng tiến: chọn một trong hai con đường, vĩnh viễn. Từ cổng còn đi được tới Hầm Mộ Hối Tiếc Nhẹ, vùng ba tầng khó hơn.")}</li>
  <li>${tr("Relics work in families and pairs: look for “Works well with”. You carry five, then you swap. Choose a route, beat its boss and reach the final stairs. Daily mode repeats the same map until midnight UTC with tougher enemies.","Nhiều cổ vật đi cùng nhau sẽ mạnh hơn: để ý dòng “Hợp với”. Mang tối đa 5 món, lấy thêm thì phải đổi. Chọn đường, hạ trùm rồi tới cầu thang cuối. Thử thách ngày có địch mạnh hơn và đổi bản đồ lúc 7 giờ sáng giờ Việt Nam.")}</li></ol>
  <p>★ ${tr("Clear 1,000 · Vault +350 · Rescue +250 · Enemy +80 · Step −2 · Watch −5. Saves stay in this browser. Settings has a code to carry them to another device.","Về đích 1.000 · Hầm bạc +350 · Giải cứu +250 · Mỗi địch +80 · Mỗi bước −2 · Mỗi buổi −5. Tiến độ được lưu ngay trên trình duyệt này. Muốn chơi tiếp ở máy khác, bạn lấy mã trong Cài đặt.")}</p>`);
}
function reward() {
  const j = J(), full = j.relics.length >= MAX_RELICS;
  const relic = (k, extra, note="") => `<button class="opt" data-act="prize" data-k="${k}" ${extra}>✦　${t(RELICS[k].name)}<small>${kw(t(RELICS[k].text))}</small>${note}</button>`;
  const why = whyBox(j.reward.why, tr("How it went","Trận vừa rồi"));
  if (ui.swap && j.reward.options.includes(ui.swap)) { app.innerHTML = `<section class="choice"><h2>${tr("Your relic shelf is full","Túi cổ vật đã đầy")}</h2>
    <p>${tr("Which one do you leave behind for","Bạn bỏ món nào để lấy")} <b>${t(RELICS[ui.swap].name)}</b>?</p>
    ${j.relics.map(k => `<button class="opt" data-act="prize" data-k="${ui.swap}" data-out="${k}">✕　${t(RELICS[k].name)}<small>${kw(t(RELICS[k].text))}</small></button>`).join("")}
    <button class="opt" data-act="unswap">‹　${tr("Pick something else","Chọn món khác")}</button></section>`; return; }
  app.innerHTML = `<section class="choice">${triumph(S,live(),j.reward.xp,tr("Victory!","Chiến thắng!"),`+${j.reward.xp} XP`,tr)}
  ${j.reward.fallen?.length?`<p class="warn">${tr("Fallen","Đã gục ngã")} · ${j.reward.fallen.map(k=>C(k).name).join(", ")}</p>`:""}${bondNews(S,j.reward.closer,tr)}${newPages(j.reward.fresh,tr)}${why}
  <h3>${tr("Choose one prize for the whole party","Chọn một phần thưởng cho cả đội")}${full?` <small>${tr("(relic shelf full: swap one)","(túi đầy: phải đổi một món)")}</small>`:""}</h3>
  ${j.reward.options.map(k=>{ const with_=matches(k,j.relics); return relic(k,"",with_.length?`<small class="fits">⇄ ${tr("Works well with","Hợp với")} ${with_.map(x=>t(RELICS[x].name)).join(", ")}</small>`:""); }).join("")}
  <button class="opt" data-act="prize" data-k="heal">♥　${tr("Hot supper","Bữa tối nóng hổi")}<small>${tr("+35% HP for everyone","Cả đội hồi 35% máu")}</small></button></section>`;
}
function route() {
  app.innerHTML = `<section class="choice"><h2>${tr("The bridge forks","Cầu rẽ hai ngả")}</h2><p>${tr("One way only. Choose your final floor.","Chỉ được chọn một đường, không quay lại được.")}</p>
  <button class="opt" data-act="route" data-k="bridge">${token("troll","76px")}${tr("Toll bridge","Cầu thu phí")}<small>${tr("Heal 25%. Face the Toll Troll and marsh beasts.","Hồi 25% máu. Đối đầu Troll Thu Phí và thú đầm lầy.")}</small></button>
  <button class="opt" data-act="route" data-k="crypt">${token("inspector","76px")}${tr("Guild vault","Hầm bạc")} · +350 ★<small>${tr("No rest. The Inspector and his clerks have 30% more HP.","Không hồi máu. Thanh tra và thuộc hạ có thêm 30% máu.")}</small></button></section>`;
}
function heal(amount) {
  for (const k of live()) J().hp[k] = Math.min(1,hpOf(k)+amount);
}
function resume() {
  const j=J();
  beginChronicle(S);
  if(j?.encounter && !j.over) {
    ui.battle=j.encounter; ui.screen="setup"; ui.notice=""; return render();
  }
  ui.screen = !j ? "title" : j.over ? "end" : j.reward ? "reward" : j.fork ? "route" : !j.main ? "pick" : j.delve ? "delve" : "town";
  ui.sel = null; ui.notice = "";
  render();
}
function muster() { // Muster Book: unlocked, locked silhouettes, Wary
  const locked = Object.keys(UNLOCK_HINT).filter(k => !S.unlocked.includes(k));
  return `<div class="card left"><h3>${tr("Muster book","Sổ nhân vật")} <span class="tip">${S.unlocked.length} ${tr("unlocked · Journeys","đã mở khóa · Hành trình")}: ${S.journeys}</span></h3>
  <div class="roster">${S.unlocked.map(k => `<div class="pc ${S.wary.includes(k) ? "wary" : ""}">${face(k)}<b>${C(k).name}</b><br>${chip(k)}${[0,1].filter(i=>S.readEndings?.[k]&(1<<i)).map(i=>`<button class="small" data-act="revisit" data-k="${k}" data-i="${i}">✦ ${tr("Ending","Kết cục")} ${i+1}</button>`).join("")}${S.wary.includes(k) ? `<br><span class="tag">${tr("Wary","Đang dè chừng")}</span> <button class="small" data-act="amends" data-k="${k}">${tr("Make amends","Làm hòa")}</button>` : ""}</div>`).join("")}
  ${locked.length ? `<details><summary>${tr("Find new heroes in town under Guild quests","Tìm nhân vật mới ở mục Nhiệm vụ hội trong thị trấn")} · ${locked.length}</summary>`:""}
  ${locked.map(k => `<div class="pc locked"><b>${C(k).name}</b><br><span class="chip">${CLASSES[C(k).cls].glyph} ${label(C(k).cls)}</span><br><span class="tip">${UNLOCK_HINT[k]}</span></div>`).join("")}${locked.length?"</details>":""}</div></div>`;
}
function pick() {
  const j = J(), re = j.reissued ?? [];
  app.innerHTML = `${re.length ? `<div class="card paper"><h3>${tr("The Daily Misfortune · Corrections","Vận Rủi Hằng Ngày · Đính chính")}</h3>${re.map(k => `<p>${tr(`We regret to report that the death of ${C(k).name} was premature. They have been reissued, and are wary of you.`,`Tòa soạn xin đính chính: ${C(k).name} chưa chết. Họ đã trở lại, nhưng còn dè chừng bạn.`)}</p>`).join("")}</div>` : ""}
  ${frontPage(S,tr)}<h2>${j.daily?`${tr("Daily","Thử thách ngày")} · ${tr("+20% enemy HP","Địch thêm 20% máu")} · `:""}${tr("Choose your leader","Chọn đội trưởng")}</h2>
  <p>${tr("Select a portrait to hear their story and review their abilities before choosing.","Chạm vào chân dung để nghe câu chuyện và xem kỹ năng trước khi chọn.")} ${j.daily?edictText(j.daily):""}</p>
  <div class="mains">${j.offers.map(k=>`<button class="card candidate" data-act="inspect" data-k="${k}">
    <span class="portrait"><img src="${splash(k)}" alt=""></span>
    <strong>${C(k).name}</strong><span>${chip(k)}</span>
    <span class="arc-name">✦ ${tr(...chronicles[k].title)}</span>
    <span class="ask">${tr("Story & skills","Câu chuyện và kỹ năng")} ›</span>
  </button>`).join("")}</div>`;
}

// ---------- Town ----------
function townScreen() {
  preloadScenes("town","dusk","marsh","delve");
  const j=J(), sel=ui.sel??j.node;
  const hiring=j.party.length<2;
  app.innerHTML=`<div class="town-title"><h2>Mudwick</h2><span>${hiring?tr("Recruit companions","Tuyển đồng đội"):tr("Party ready","Đội đã đủ")} · ${live().length}/3</span>
    ${j.daily?"":ledgerButton(S,tr)}</div>
    <div class="goals">${sagaBanner(S,tr,{focus:!hiring,level:lvl(j.main),after:j.daily?"":nextUp(S,tr)})}${tracker(j,tr)}${sideLog(S,tr)}</div><div class="borough">${townMap(j,sel,tr,S.petition && placeOf(S,S.petition),meeting(S)?.place ?? (saga(S).step===2?"marsh":null))}
      <aside id="place" aria-live="polite">${townPanel(sel)}</aside>
      <div class="company">${partyPanel()}
      ${j.charge || j.sight ? `<p class="tip">${[j.sight && tr("+1 sight next floor","Tầng tới nhìn xa thêm 1 ô"),j.charge && tr("+25 starting charge next battle","Trận tới được ra tay sớm hơn")].filter(Boolean).join(" · ")}</p>`:""}
      <details class="gazette"><summary>${tr("The Classifieds","Rao vặt")}</summary>${classifieds()}</details></div>
    </div>`;
}
const relicShelf = () => J().relics.length ? `<details class="relics"><summary>${tr("Relics","Cổ vật")} ${J().relics.length}/${MAX_RELICS} · ${J().relics.map(r => t(RELICS[r].name)).join(", ")}</summary>${J().relics.map(r => `<p class="tip"><b>${t(RELICS[r].name)}</b> · ${kw(t(RELICS[r].text))}</p>`).join("")}</details>` : "";
function partyPanel() {
  const j = J(), slots = live(); const card = (k, m) => `<div class="pc ${m ? "main" : ""}">${face(k)}<b>${C(k).name}</b>${m ? ` <span class="tag">${tr("Leader","Đội trưởng")}</span>` : ""}<br>${chip(k)} <span class="tip">${tr("Lv","Cấp")} ${lvl(k)}</span><div class="hpbar"><i style="width:${hpOf(k) * 100}%"></i></div><div class="tip">${tr("Knack","Sở trường")}: ${C(k).knack}</div>${rank(S,k,tr)}</div>`;
  return `<div class="card party"><div class="row3">${slots.map((k, i) => card(k, i === 0)).join("")}${slots.length < 3 ? `<div class="pc empty">${tr("Open slot","Ô trống")}</div>` : ""}</div>
  ${j.items.length ? `<p class="tip">${tr("Items","Vật phẩm")}: ${j.items.map(i => t(ITEMS[i])).join(", ")}</p>` : ""}${relicShelf()}${bondStrip(S,slots,tr)}</div>`;
}
function townPanel(id) {
  const n = TOWN[id], j = J(), here = j.node === id, done = j.done[id], night = isNight();
  const descriptions={
    tavern:tr("Hire two companions here for free. Swap them when you return.","Tuyển miễn phí hai đồng đội. Quay lại đây để đổi người."),
    inn:tr("Rest until dawn to restore all HP and reopen town encounters.","Nghỉ tới sáng để hồi đầy máu và mở lại sự kiện trong thị trấn."),
    ferry:j.cands.some(c=>c.at==="ferry")?tr("A companion is waiting on the pier.","Một đồng đội đang chờ bên cầu tàu."):tr("Regroup and switch companions.","Tập hợp và đổi đồng đội."),
    customs:night?tr("The guards are sleepy. Sneak in to get a permit.","Lính gác đang buồn ngủ. Lẻn vào lấy giấy phép."):tr("Secure a permit to open the iron door in the marsh.","Lấy giấy phép để mở cửa sắt trong đầm lầy."),
    library:tr("Half of it sank in 1204. Ada runs the other half.","Một nửa thư viện chìm từ năm 1204. Ada trông coi nửa còn lại."),
    square:tr("Everyone passes through. Some of them have been waiting for you.","Ai cũng đi ngang qua đây. Vài người trong số họ đang đợi bạn."),
    newsroom:tr("The Daily Misfortune. Tomorrow’s disasters, on sale today.","Tòa báo Vận Rủi Hằng Ngày. Tai họa ngày mai, bán ngay hôm nay."),
    brawl:tr("Practice your formation and earn XP. A defeat here is never fatal.","Thử đội hình và nhận XP. Thua tại đây không mất nhân vật."),
    marsh:tr("The road out of town. New places open as the main story moves on.","Đường ra khỏi thị trấn. Nơi mới sẽ mở dần theo cốt truyện chính.")
  };
  let body=`<h2>${icon(id)} ${tr(n.name,placeNames[id][1])}</h2><p>${descriptions[id]}</p>`;
  const arc=chronicles[j.main];
  if(meeting(S)?.place===id) body+=`<button class="talk story" data-act="saga">★ ${tr("Main story","Cốt truyện chính")}</button>`;
  if(j.personal?.stage===0 && arc.place===id) body+=`<button class="talk" data-act="personal">✦ ${tr("Talk to","Gặp")} ${C(arc.witness).name}</button>`;
  if(S.petition && placeOf(S,S.petition)===id) body+=`<button class="talk" data-act="petition">◆ ${tr("Talk to","Gặp")} ${C(S.petition).name}</button>`;
  if(n.type==="battle")body+=`<div class="opponents">${practice(S,lvl(j.main)).foes.map(f=>`<span>${token(f,"64px")}${t(FOES[f].name)}</span>`).join("")}</div>`;
  if(id==="marsh")body+=`<p class="warn">${tr("If your leader falls, the journey ends.","Hành trình kết thúc nếu đội trưởng gục ngã.")}</p>`;
  if(done)body+=`<span class="tag">${tr("Done today","Đã xong hôm nay")}</span>`;
  const act = n.type === "inn" ? tr("Sleep until dawn","Nghỉ đến sáng") : n.type === "gate" ? tr("Choose a destination","Chọn điểm đến") : n.type === "battle" ? tr("Practise · 1 watch","Đấu tập · tốn 1 buổi") : ["event", "scene"].includes(n.type) ? tr("Enter · 1 watch","Vào · tốn 1 buổi") : tr("Walk there","Đi tới");
  body += `<p>${!here || ["inn", "gate", "event", "battle", "scene"].includes(n.type) ? `<button class="primary" data-act="go" data-id="${id}" ${done && n.type !== "inn" ? "disabled" : ""}>${here && ["rest", "landmark"].includes(n.type) ? "" : act}</button>` : ""}</p>`;
  if(n.type==="battle") body+=cupCard(S,lvl(j.main),done,t,tr);
  if (here && ["rest", "landmark", "inn"].includes(n.type)) body += musterPanel();

  return `<div class="card">${body}</div>`;
}
function classifieds() {
  const j = J(), b = [tr("KNIGHT seeks gentle employment. No dragons. Apply at The Leaky Tankard.","HIỆP SĨ tìm việc nhẹ nhàng. Không rồng. Liên hệ quán Cốc Rò."), tr("WANTED: anyone who has seen a goblin named Wick. Last seen tangled.","TÌM NGƯỜI từng thấy yêu tinh tên Wick. Lần cuối: đang mắc lưới."), tr("LIBRARY NOTICE: all fines from 1204 are still payable, in person, downstairs.","THƯ VIỆN: tiền phạt từ năm 1204 vẫn phải nộp, trực tiếp, dưới tầng hầm.")];
  if (!j.done.customs) b.push(tr("LEAD: Customs House has a Permit. Guards are laxer at night.","MÁCH NHỎ: Hải quan có giấy phép. Ban đêm lính gác lơ là hơn."));
  if (isNight()) b.push(tr("NIGHT NOTICE: the tavern is lively; the market is closed.","TIN ĐÊM: quán rượu đông vui, chợ đã đóng."));
  return b.map(x => "• " + x).join("<br>");
}
function musterPanel() {
  const j = J(), here = j.node, hire = j.cands.filter(c => (c.at === "tavern" && here === "tavern") || (c.at === "ferry" && here === "ferry")), full = j.party.length >= 2;
  const row = (k,btn)=>`<div class="pc rosterline">${face(k)}<div><b>${C(k).name}</b><small>${label(C(k).cls)} · ${label(C(k).role)} · ${tr("Level","Cấp")} ${j.party.includes(k)?lvl(k):joinLevel(j,k)}</small></div>${btn}
    <details><summary>${tr("Abilities","Chiêu thức")}</summary><p class="tip">${C(k).knack} · ${C(k).terms}<br>${C(k).styles.map(s=>s.name).join(" / ")}</p></details></div>`;
  return `<h3>${tr("Muster book","Sổ đồng đội")}</h3>` +
    j.party.map(k => row(k, `<button class="small" data-act="bench" data-k="${k}">${tr("Send to bench","Cho nghỉ dự bị")}</button>`)).join("") +
    j.bench.map(k => row(k, `<button class="small" data-act="hire" data-k="${k}" ${full ? "disabled" : ""}>${tr("Re-hire","Tuyển lại")}</button>`)).join("") +
    hire.map(c => row(c.key, `<button class="small primary" data-act="hire" data-k="${c.key}" ${full ? "disabled" : ""}>${tr("Hire (free)","Tuyển miễn phí")}</button>`)).join("") +
    (full ? `<p class="tip">${tr("Bench a companion to open a slot.","Cho một đồng đội dự bị để đổi người.")}</p>` : "") +
    (lvl(j.main)>CATCH_UP+1 ? `<p class="tip">${tr(`Newcomers catch up on the way: they join at most ${CATCH_UP} levels below your leader.`,`Người mới được đội trưởng kèm cặp dọc đường: vào đội là chỉ kém đội trưởng nhiều nhất ${CATCH_UP} cấp.`)}</p>` : "");
}
function goTown(id) {
  const j = J(), n = TOWN[id];
  if (n.type === "inn") { j.watch += j.watch % 2 === 1 ? 1 : 2; j.hp = {}; j.done = {}; j.node = id; ui.notice = tr("You sleep until dawn. Everyone is healed and the town's events reset.","Bạn ngủ tới bình minh. Cả đội hồi đầy máu và sự kiện trong thị trấn mở lại."); sfx("heal"); save(); return render(); }
  if (n.type === "gate") { dlgbody.innerHTML = worldMap(S,lvl(j.main),tr); dlg.showModal(); return; }
  j.prev = j.node; j.node = id;
  if (!["event", "battle", "scene"].includes(n.type) || j.done[id]) { save(); return render(); }
  if (n.type === "battle") return startSetup({ ...practice(S,lvl(j.main)), kind: "town", node: id });
  if (n.type === "scene") { save(); render(); return showBoard(taleCard(previewTale(j,sceneOf(j,id)),"townscene",tr,id)+`<p><button data-act="closedlg">${tr("Not now","Để sau")}</button></p>`); }
  openEvent(id);
}

// ---------- Events (dice, day and night) ----------
const roll = (id, i) => (hash(J().seed + ":" + id + ":" + i + ":" + Math.floor(J().watch / 2)) % 6) + 1;
function openEvent(id) {
  const ev=previewTownEvent(J(),id);
  if (!ev) return;
  const opts=ev.options.map((o,i)=>o.need ? checkOption(t(o.label),o,"opt",i,tr,o.easier?tr(" (easier at night)"," (ban đêm dễ hơn)"):"",id) : `<button class="opt" data-act="opt" data-id="${id}" data-i="${i}" ${o.allowed?"":"disabled"}>${t(o.label)}
    <small>${o.cls?tr("Class option. ","Cần đúng nghề. "):""}${tr("Sure thing.","Chắc chắn thành công.")} ${o.allowed?"":tr(`(needs a ${o.cls})`,`(cần có ${label(o.cls)} trong đội)`)}</small></button>`).join("");
  dlgbody.innerHTML=`<h2>${t(ev.title)}</h2><p>${t(ev.text)}</p>${opts}${checkRule(tr)}<p class="tip">${tr("A preview spends nothing.","Xem trước không tốn gì.")}</p><button data-act="closedlg">${tr("Back","Quay lại")}</button>`;
  dlg.showModal();
}
function chooseOption(id,index,who) {
  const result=settleTownEvent(J(),id,index,roll,who);
  if (!result) return;
  const {title,check,text,got}=result;
  const message=t(text)+(got?` (${tr("Got","Nhận")}: ${t(got)})`:"");
  const lesson=check && !check.ok ? `<p class="goal">${gainText([["lesson",{who:check.who,xp:LESSON}]],tr)}</p>` : "";
  sfx(check && !check.ok ? "lose" : "page");
  const head=check ? checkSum(check,tr) : "";
  const quest=id==="customs"?deed("customs"):"";
  dlgbody.innerHTML=`<section><h2>${t(title)}</h2>${head}<div class="after-roll"><p>${message}</p>${lesson}${quest?`<p class="goal">${quest}</p>`:""}<p><button class="primary" data-act="closedlg">${tr("Carry on","Tiếp tục")}</button></p></div></section>`;
  save(); nav(); tumble(dlgbody,reduced);
}

// ---------- Delve ----------
function newFloor(n) {
  const d = J().delve, r = region(), last = n >= r.floors;
  const F = genFloor(r.art ? hash(J().seed+":"+d.region) : J().seed, n, { crypt:J().route==="crypt", monsters:r.monsters?.[n], guardian:r.guardian, altar: n < r.floors, captive: n === 1 && !r.monsters && (J().daily || !S.unlocked.includes("wick")) ? "wick" : null, boss: last });
  if(r.art) F.event=null; // Story encounters belong to the three campaign regions.
  d.sight=J().sight??0; J().sight=0; d.floor = n; d.F = F; d.pos = [...F.entrance]; d.rev = []; d.turn = 0; delete d.noticeTurn; d.gateOpen = false; d.hasKey = false; d.healUsed = false; d.altarUsed = false; d.freed = false; d.eventDone = false;
  if (S.unlocked.includes("wick")) F.captive=null;
  progress(S,"find");
  updateSight();
}
function updateSight() { const d = J().delve, set = new Set(d.rev), rad = (J().personal?.choice===1?1:0) + (d.sight||0) + Math.max(1,sightRadius(isNight(), live().some(k => C(k).nightSight)) - (edict(J().daily)==="fog"?1:0)); reveal(d.F, set, d.pos, rad); d.rev = [...set]; d.rad = rad; }
function enterDelve(id="marsh") {
  const j = J(); if(!Object.hasOwn(REGIONS,id) || j.loc!=="town" || j.over || j.encounter) return;
  if(!regionOpen(S,id)) return;
  dlg.close(); ui.notice=""; j.loc = "delve"; if(j.retreat && (j.retreat.region??"marsh")===id) { j.delve=j.retreat; delete j.retreat; progress(S,"find"); updateSight(); ui.screen="delve"; save(); return render(); } delete j.retreat; j.route = id==="marsh" ? undefined : id; startExpedition(S); errandExpedition(S); j.delve = { region: id, floor: 1, fallen: [], restored: {}, log: [], guest: null }; newFloor(1);
  j.delve.log.push(tr("Return to the blue portal to retreat.","Quay lại cổng xanh để rút lui.")); ui.screen = "delve"; save(); render();
}
let trip=null;
let zoom=matchMedia("(max-width:600px)").matches;
function delveScreen() {
  const j=J(), d=j.delve, F=d.F;
  preloadFoes([...F.monsters.map(m=>m.type),...(region().guards??["clerk","netter","slinger"])]);
  const atGate=d.pos[0]===F.entrance[0] && d.pos[1]===F.entrance[1];
  const boss=F.monsters.find(m=>m.id==="boss" && m.alive);
  const destination=d.floor===2&&j.route==="crypt"?tr("Guild vault","Hầm bạc"):tr(...region().name);
  const objective=boss?tr("Defeat the guardian at the eastern stairs","Hạ trùm ở thang phía đông"):tr("Find the stairs to the east","Tìm cầu thang phía đông");
  const fallen=d.fallen.filter(f=>!f.gone);
  const old=$(".grid"), oldMessage=$("#echo")?.textContent;
  const offsetX=Math.max(0,Math.min(W-7,d.pos[0]-3));
  const offsetY=Math.max(0,Math.min(H-5,d.pos[1]-2));
  const buttons=[[0,-1,"▲","Up","Lên"],[-1,0,"◀","Left","Trái"],[0,1,"▼","Down","Xuống"],[1,0,"▶","Right","Phải"]];
  const countdown=12-d.turn%12;
  app.innerHTML=`<section class="expedition">
    <div class="exp-head"><h2>${destination} <small>${d.floor}/${region().floors}</small></h2>
      <span>${icon(isNight()?"moon":"sun")} ${countdown} ${isNight()?tr("to dawn","bước tới bình minh"):tr("to dusk","bước tới hoàng hôn")}</span></div>
    <div class="twolines">${sagaBanner(S,tr)}${tracker(j,tr)}</div><div class="maplay"><section>
      <div class="bearing"><b>${objective}</b><span>${d.hasKey&&!d.gateOpen?tr("Key found","Đã có chìa"):tr("Sight","Tầm nhìn")+" "+d.rad}</span></div>
      <div class="map-window ${zoom?"close-view":""}" style="--left:${offsetX*100/W}%;--top:${offsetY*100/H}%">
        ${floorMap(j,tr,face)}
      </div>
      <div class="trail-bar" role="status"><div id="trail"></div><div id="echo">${kw(surroundings(d,tr))}</div>
        <button class="small" data-act="zoom" aria-pressed="${zoom}">${zoom?tr("Full map","Xem cả bản đồ"):tr("Zoom in","Phóng to")}</button></div>
      <div class="steer"><div class="dpad">${buttons.map(([dx,dy,g,en,vi])=>`<button data-act="mv" aria-disabled="${F.grid[d.pos[1]+dy]?.[d.pos[0]+dx]!=="."}" data-dx="${dx}" data-dy="${dy}" aria-label="${tr(en,vi)}">${g}</button>`).join("")}</div>
        <div class="trail-help"><b>${tr("Turn","Lượt")} ${d.turn} · ★ ${score(j)}</b>
        <p>${tr("Swipe, use arrows or tap a path. Tap a distant tile twice to walk there.","Vuốt, dùng phím mũi tên hoặc chạm ô bên cạnh. Chạm hai lần vào ô xa để đi tới.")}</p></div></div>
    </section>
    <aside><div class="leader-hud">${face(j.main)}<div><b>${C(j.main).name} · ${Math.round(hpOf(j.main)*100)}% HP</b>
      <small>${tr("Keep your leader alive","Bảo vệ đội trưởng")}</small></div></div>
      ${atGate?`<button class="return-gate" data-act="retreat">${tr("Retreat · 1 watch","Rút lui · tốn 1 buổi")}</button>`:""}
      ${partyPanel()}
      ${fallen.length?`<p class="warn">${tr("Fallen","Đã gục")} · ${fallen.map(f=>C(f.key).name).join(", ")}</p>`:""}
      <details class="card atlas-key" open><summary>${tr("Map key","Ký hiệu trên bản đồ")}</summary>${fieldGuide(tr)}
      <p class="tip">${tr("Monsters move each step. Watch for ambushes. A key, permit or Hilda opens the iron door.","Quái di chuyển sau mỗi bước. Cẩn thận phục kích. Dùng chìa khóa, giấy phép hoặc Hilda để mở cửa sắt.")}</p></details>
      <details class="card"><summary>${tr("Travel log","Nhật ký")}</summary><div id="dlog">${d.log.slice(-10).reverse().map(l=>`<p>${kw(l)}</p>`).join("")}</div></details>
    </aside></div></section>`;
  if(!reduced && old && d.turn>0) {
    animateStep(old,$(".grid"));
    if(d.noticeTurn===d.turn && oldMessage!==$("#echo").textContent) {
      $("#echo").animate([{color:"#fff196",translate:"0 6px"},{color:"#fff3d3",translate:"0"}],650);
      $(".leader").animate([{boxShadow:"0 0 6px 1px #fff1a4"},{boxShadow:"0 0 28px 15px #ffe383"},{boxShadow:"0 0 12px #ffed80"}],560);
    }
  }
  if(trip) markPath();
}

function clearPath(){
  if(trip) clearTimeout(trip.timer);
  trip=null;
  $(".grid")?.querySelectorAll(".trail").forEach(cell=>cell.classList.remove("trail","goal"));
  $("#trail")?.replaceChildren();
}
function markPath() {
  for(const [x,y] of trip.steps){
    const el=$(`.cell[data-x="${x}"][data-y="${y}"]`);
    el?.classList.add("trail");
    if(x===trip.x && y===trip.y) el?.classList.add("goal");
  }
  $("#trail").innerHTML=`${trip.running?"":`<button data-act="walk">${tr("Walk","Di chuyển")} · ${trip.steps.length}</button>`}
    <button data-act="cancelwalk">${tr("Stop","Dừng")}</button>`;
}
function walk() {
  if(!trip || ui.screen!=="delve" || dlg.open || document.hidden) return clearPath();
  const d=J().delve, turn=d.turn, log=d.log.length;
  const known=d.F.monsters.filter(m=>visibleEnemy(d,m)).map(m=>m.id);
  const [x,y]=trip.steps.shift();
  trip.running=true;
  moveParty(x-d.pos[0],y-d.pos[1]);
  if(!trip || dlg.open || ui.screen!=="delve" || !trip.steps.length || d.turn===turn || d.log.length!==log) return clearPath();
  const threat=d.F.monsters.find(m=>visibleEnemy(d,m) && !known.includes(m.id));
  if(threat) {
    clearPath();
    $("#echo").textContent=tr("Path paused · ","Dừng di chuyển · ")+t(FOES[threat.type].name);
    return;
  }
  trip.timer=setTimeout(walk,310);
}
function tapTile(x,y) {
  if(trip?.running) return clearPath();
  if(trip?.x===x && trip.y===y) return walk();
  clearPath();
  const j=J(), d=j.delve, dx=x-d.pos[0], dy=y-d.pos[1];
  if(!dx&&!dy) return;
  if(Math.abs(dx)+Math.abs(dy)===1) return moveParty(dx,dy);
  const steps=exploredRoute(d,x,y,d.gateOpen||d.hasKey||j.items.includes("permit")||live().some(k=>C(k).opensGate));
  if(!steps.length) {
    $("#echo").textContent=tr("No explored path to that tile.","Chưa có đường đã khám phá tới ô này.");
    return;
  }
  trip={x,y,steps};
  markPath();
}

let swipe, swiped=false;
app.addEventListener("pointerdown",e=>{
  swiped=false;
  swipe=e.target.closest(".grid")&&e.isPrimary?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;
});
app.addEventListener("pointercancel",()=>swipe=null);
app.addEventListener("pointerup",e=>{
  if(!swipe || swipe.id!==e.pointerId || ui.screen!=="delve")return;
  const x=e.clientX-swipe.x,y=e.clientY-swipe.y;
  swipe=null;
  if(Math.max(Math.abs(x),Math.abs(y))<24)return;
  clearPath();
  swiped=true;
  if(Math.abs(x)>Math.abs(y)) moveParty(Math.sign(x),0);
  else moveParty(0,Math.sign(y));
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)clearPath()});
function dlogPush(m) { const d=J().delve; d.log.push(m); d.noticeTurn=d.turn; }
function moveParty(dx, dy) {
  if (ui.screen !== "delve" || dlg.open || Math.abs(dx)+Math.abs(dy)!==1) return;
  const j = J(), d = j.delve, F = d.F, nx = d.pos[0] + dx, ny = d.pos[1] + dy;
  if (nx < 0 || ny < 0 || nx >= W || ny >= H || F.grid[ny][nx] === "#") {
    sfx("bump");
    if(!reduced) $(".walker[data-walker=party]")?.animate([{translate:"0"},{translate:`${dx*20}% ${dy*20}%`},{translate:"0"}],150);
    return;
  }
  const at = p => p && p[0] === nx && p[1] === ny;
  if (F.gate && at(F.gate) && !d.gateOpen) {
    const opener = live().map(C).find(c => c.opensGate); const permit = j.items.includes("permit");
    if (d.hasKey) { d.gateOpen = true; sfx("key"); dlogPush(tr("The key turns. The iron door swings open.","Chìa xoay. Cửa sắt mở ra.")); }
    else if (opener) { d.gateOpen = true; sfx("key"); dlogPush(tr(`${opener.name} opens the iron door with ${opener.knack}.`,`${opener.name} mở cửa sắt bằng ${opener.knack}.`)); }
    else if (permit) { d.gateOpen = true; sfx("key"); dlogPush(tr("The damp Permit is accepted by the iron door, reluctantly.","Cửa sắt ngửi tờ giấy phép ẩm rồi miễn cưỡng mở ra.")); }
    else { sfx("bump"); dlogPush(tr("The iron door is locked. Find the key, or bring a Knack or Permit.","Cửa sắt bị khóa. Tìm chìa, hoặc mang theo giấy phép hay người biết mở khóa.")); return render(); }
  }
  const mon = F.monsters.find(m => m.alive && m.x === nx && m.y === ny && !m.hidden); if (mon) { return startDelveBattle(mon, "party"); }
  sfx("step"); d.pos = [nx, ny]; j.steps=(j.steps||0)+1; d.turn++; if (d.turn % 12 === 0) { j.watch++; dlogPush(isNight() ? tr("Night falls. Your sight narrows.","Đêm xuống. Tầm nhìn thu hẹp.") : tr("Dawn breaks. You can see farther.","Bình minh. Tầm nhìn mở rộng.")); }
  updateSight();
  const found=progress(S,"find");
  if(found) dlogPush(tr("Your leader found a clue.","Đội trưởng đã tìm thấy manh mối."));
  if (arrive()) return;
  const t = touching(F, d.pos); if (t) return startDelveBattle(t.m, "party");
  const hit = monsterTurn(F, d.pos, J().seed, d.turn, (x, y) => visible(d, x, y)); updateSight();
  if (hit) return startDelveBattle(hit.m, "monster", hit.seen);
  save(); render();
  if(found) openNovel();

}
function arrive() {
  const j = J(), d = j.delve, F = d.F, p = d.pos, at = q => q && q[0] === p[0] && q[1] === p[1];
  if (F.key && at(F.key) && !d.hasKey) { d.hasKey = true; sfx("key"); dlogPush(tr("Rusty key found. The iron gate will open.","Đã nhặt chìa khóa mở cửa sắt.")); }
  if (at(F.heal) && !d.healUsed) { d.healUsed = true; sfx("heal"); j.hp = {}; dlogPush(tr("Fountain · Party fully healed","Suối hồi máu · Cả đội đầy máu")); }
  const ch = F.chests.find(c => c.x === p[0] && c.y === p[1] && !c.open);
  if (ch) { ch.open = true; sfx(ch.kind==="mimic"?"alarm":"chest");
    const quest=ch.kind!=="mimic" && deed("chest"); if(quest) dlogPush(quest);
    if (ch.kind === "mimic") { const m = F.monsters.find(m => m.type === "mimic" && m.alive); if (m) { m.hidden = false; dlogPush(tr("The chest is not a chest!","Cái rương không phải là rương!")); render(); startDelveBattle(m, "monster", false, true); return true; } }
    else if (ch.kind === "supply") { j.hp = Object.fromEntries(live().map(k => [k, Math.min(1, hpOf(k) + 0.3)])); dlogPush(tr("Supplies found · +30% party HP","Tìm thấy lương thực · +30% máu cả đội")); }
    else { const pool = Object.keys(RELICS).filter(r => !j.relics.includes(r)); if (pool.length) { const r = pool[hash(j.seed + ":chest:" + p) % pool.length]; if(j.relics.length<MAX_RELICS) j.relics.push(r); else { heal(.35); dlogPush(tr("Relic case full. +35% HP instead.","Túi cổ vật đã đầy. Đổi lấy +35% máu.")); return false; } dlogPush(`${tr("Relic found","Tìm thấy cổ vật")}: ${t(RELICS[r].name)}. ${kw(t(RELICS[r].text))}`); } else dlogPush(tr("An empty chest. It apologises.","Rương rỗng. Nó xin lỗi.")); } }
  if (at(F.event) && !d.eventDone) { save(); render(); showBoard(taleCard(previewTale(j,taleOf(j)),"tale",tr)); return true; }
  if (at(F.altar) && !d.altarUsed) { save(); render(); openAltar(); return true; }
  if (F.captive && at(F.captive.pos) && !d.freed) { save(); render(); openCaptive(); return true; }
  if (at(F.exit)) {
    if (d.floor < lastFloor(j)) {
      if(regionOf(j)==="marsh") { j.fork=true; save(); resume(); return true; }
      heal(.15); newFloor(d.floor+1); sfx("page"); dlogPush(tr(`Floor ${d.floor}. Deeper, and better organised. +15% HP.`,`Tầng ${d.floor}. Sâu hơn, và ngăn nắp hơn. +15% máu.`));
      save(); render(); return true;
    }
    const boss = F.monsters.find(m=>m.id==="boss" && m.alive);
    if (boss) { startDelveBattle(boss,"party"); return true; }
    if(j.personal?.stage===2) {
      save(); render(); openNovel(); return true;
    }
    progress(S,"cross");
    leaveDelve(); finishJourney(true, REGIONS[j.route] ? tr(...REGIONS[j.route].won) :
      j.route==="crypt" ? tr("The Guild vault opens. The Inspector has filed her own resignation.","Hầm bạc mở ra. Thanh tra đã tự nộp đơn từ chức.") : tr(...REGIONS.marsh.won)); return true;
  }
  return false;
}
function openAltar() {
  const d = J().delve, fall = d.fallen.filter(f => !f.gone && !d.restored[f.key] && !f.noRestore);
  dlgbody.innerHTML = `<h2>${tr("Restoration altar","Bàn thờ hồi sinh")}</h2><p>${tr("Clause 7 is carved in the stone.","Trên đá khắc dòng chữ: Điều 7.")} <i>${tr("Any adventurer who expires upon the Premises shall be restored for the purposes of continued liability.","Ai lỡ chết trong khu vực này sẽ được cho sống lại để đóng phạt cho đủ.")}</i> ${tr("Once per delve per character. Your leader cannot be restored.","Mỗi người chỉ được hồi sinh một lần mỗi chuyến. Đội trưởng thì không.")}</p>` +
    (fall.length ? fall.map(f => `<button class="opt" data-act="restore" data-k="${f.key}">${tr("Sign the clause for","Hồi sinh")} ${C(f.key).name}<small>${tr("Returns at half HP. If they fall again this delve, they are gone for this journey.","Sống lại với nửa máu. Nếu gục lần nữa trong chuyến này, họ sẽ rời hành trình.")}</small></button>`).join("") : `<p class="tip">${tr("Nobody has fallen. The sign reads: No refunds.","Chưa ai gục. Tấm biển ghi: Không hoàn tiền.")}</p>`) + `<p><button data-act="declinealtar">${tr("Decline","Bỏ qua")}</button></p>`;
  dlg.showModal();
}
function openCaptive() {
  dlgbody.innerHTML = `<h2>${tr("A captive","Có người mắc lưới")}</h2><p>${tr("A frog net, a muffled voice and a polite note: “Please do not leave me.” A goblin named Wick is tangled inside. Two frogs guard the knot.","Một tấm lưới ếch, một giọng nói nghẹt và mẩu giấy lịch sự: “Xin đừng bỏ tôi lại.” Yêu tinh Wick mắc kẹt bên trong. Hai con ếch đứng gác bên cạnh.")}</p>
  ${checkOption(tr("Slip the net loose quietly","Lặng lẽ gỡ lưới"),{skill:"nimble",need:6,allowed:true,testers:testers(J(),"nimble",6)},"rescue",0,tr,tr(" · if it fails, the captors wake"," · thất bại thì bọn ếch tỉnh dậy"))}
  <button class="opt" data-act="rescue" data-how="fight">${tr("Fight the captors","Đánh bọn canh giữ")}<small>${tr("A real battle. Your leader can die.","Trận đấu thật. Đội trưởng có thể gục ngã.")}</small></button>`; dlg.showModal();
}
function freeWick() {
  const j = J(), d = j.delve; d.freed = true; j.rescued=true; if (!S.unlocked.includes("wick")) S.unlocked.push("wick");
  sfx("level"); dlogPush(tr("Wick is free and unlocked! He joins you for the rest of the delve.","Wick được tự do và đã mở khóa! Cậu đi cùng bạn hết chuyến này.")); d.guest = "wick"; fillGuest();
}
function fillGuest() { const j = J(), d = j.delve; if (d.guest && !d.fallen.some(f=>f.key===d.guest) && j.party.length < 2 && !j.party.includes(d.guest)) { j.party.push(d.guest); catchUp(j,d.guest); } }
function leaveDelve(retreat = false) {
  const j = J(), d = j.delve; d.fallen.filter(f => !f.gone).forEach(f => { if (!j.deceased.includes(f.key)) j.deceased.push(f.key); });
  if (d.guest) { j.party = j.party.filter(k => k !== d.guest); j.bench=j.bench.filter(k=>k!==d.guest); }
  if(retreat) { j.retreat=d; d.fallen=[]; d.guest=null; } j.loc = "town"; j.delve = null; if (retreat) { j.watch++; ui.sel="tavern"; } ui.screen = "town";
}

// ---------- Battle setup ----------
function startSetup(b) {
  ui.notice=""; const j = J(); const used = new Set();
  const party = live().map(k => { const si = j.styles[k] ?? 0, s = C(k).styles[si]; let [c, r] = s.home; for (let t = 0; t < 12 && used.has(c + "," + r); t++) { r = (r + 1) % 3; if (t % 3 === 2) c = (c + 1) % 3; } used.add(c + "," + r);
    return { key: k, col: c, row: r, styleIndex: si, level: lvl(k), branch: lvl(k)>=10 ? S.advances?.[k] : undefined, hpPct: hpOf(k), isMain: k === j.main }; });
  ui.battle = j.encounter = { ...b, party, sel: null, lethal: b.kind === "delve" }; ui.screen = "setup"; save(); render();
  if(b.kind==="delve" && !reduced) encounterIntro($("#stagebox"),b,tr);
}
function startDelveBattle(m, by, seen = true, forced = false) {
  const j = J(), d = j.delve, F = d.F; if (m.hidden) m.hidden = false;
  const pack = F.monsters.filter(x => x.alive && (x === m || Math.abs(x.x - m.x) + Math.abs(x.y - m.y) <= 2) && !x.hidden).slice(0, 3);
  if (!pack.includes(m)) pack.unshift(m); const sneak = by === "party" && !m.noticed && m.behavior !== "boss" && m.behavior !== "ambusher", ambush = by === "monster" && !seen;
  const head = sneak ? { 0: 30, 1: 0 } : ambush || forced ? { 0: 0, 1: 30 } : { 0: 0, 1: 0 };
  const group=pack.slice(0,3), foes=group.map(x=>x.type);
  if(group.some(x=>x.id==="boss")) {
    if(foes.length<2) foes.push(region().guards?.[0] ?? (j.route==="crypt"?"clerk":"netter"));
    if(j.route!=="bridge" && foes.length<3) foes.push(region().guards?.[1] ?? "slinger");
  }
  startSetup({ foes, lvl: d.floor + region().foeLevel, kind: "delve", pack: group.map(x => x.id), headStart: head, start: sneak ? "Sneak attack: your party starts with a head start." : ambush || forced ? "Ambush! The enemy starts with a head start." : "A normal start." });
}
function curSetup() { const b = ui.battle; const s = buildSetup(b.party, b.foes, { lvl: b.lvl, relics: J().relics, foeHp: (J().daily ? 1.2 : 1) * (J().route==="crypt" && b.kind==="delve" ? 1.3 : 1) * (b.foeHp ?? 1) });
  for (const u of s.units) if (u.side) u.name = t(u.name);
  return s; }
function stageUnitsForSetup(s, sel) { return s.units; }
const miniFoe=u=>`<span class="foechip">${token(u.key,"30px")}${u.name}</span>`;
function setup() {
  const b = ui.battle, j = J(), s = curSetup(), tg = firstTargets(s), sel = b.sel ? s.units.find(u => u.id === b.sel) : null;
  const rng2 = sel ? rangeTiles(s, sel) : new Set(), drop = new Set();
  if (sel) for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) if (!s.units.some(u => u.col === c && u.row === r)) drop.add(c + "," + r);
  const night = isNight() || b.dark, aims = foeAims(s), danger = threats(s, aims), advice = leaderAdvice(s, aims, tr);
  for (const u of s.units) if (danger[u.id]) u.threat = { n: danger[u.id].now.length + danger[u.id].soon.length, hot: danger[u.id].now.length > 0 };
  const cards = s.units.filter(u => u.side === 0).map((u, i) => { const p = b.party[i], c = C(p.key), st = c.styles[p.styleIndex], aim = tg[u.id], low = u.hp < u.maxHp / 2;
    return `<div class="card fighter ${b.sel === u.id ? "selc" : ""}" data-act="unit" data-id="${u.id}">
    <div class="who">${token(p.key,"44px",p.branch)}<div><b>${u.isMain ? "★ " : ""}${c.name}</b><small>${CLASSES[c.cls].glyph} ${label(c.cls)} · ${tr("Lv","Cấp")} ${p.level}${u.branch?` · ♛ ${tr(...u.branch.name)}`:""}</small></div><span class="hp ${low?"low":""}">${u.hp}/${u.maxHp}<i style="--hp:${u.hp/u.maxHp*100}%"></i></span></div>
    <div class="stylebtns">${c.styles.map((x, k) => `<button class="${k === p.styleIndex ? "on" : ""}" aria-pressed="${k === p.styleIndex}" data-act="style" data-k="${p.key}" data-i="${k}">${x.name}</button>`).join("")}</div>
    <p class="aim">🎯 ${aim ? `${tr("Will hit","Sẽ đánh")} <b>${aim.name}</b> (${t(aim.why)})` : tr("No foe in reach yet, will walk first","Chưa với tới ai, sẽ tiến lên trước")}</p>
    ${threatLine(danger[u.id], tr)}
    <details><summary data-act="peek" data-id="${u.id}">${tr("Moves","Xem chiêu thức")}</summary>
    <p class="tip">${kw(t(st.note))} ${tr("Picks targets by","Chọn mục tiêu theo")}: ${st.prio.map(k=>tr(k,WORDS[k]??k)).join(" → ")}.</p>
    <p class="tip"><b>${c.attack.name}</b>: ${tr(describeShape(c.attack),reachVI(c.attack))}.</p>
    <p class="tip"><b>${c.skill.name}</b> (${kw("[[Cooldown]]")} ${c.skill.cd}): ${kw(tr(c.skill.text[st.variant],c.skill.vi[st.variant==="a"?0:1]))}</p>
    <p class="tip"><b>${c.ult.name}</b> (${kw("[[Ultimate]]")}, ${kw("[[Gauge]]")} ${Math.round(u.gauge)}/100): ${kw(tr(c.ult.text,c.ult.vi))}</p>
    ${u.branch?`<p class="tip">♛ ${tr(...u.branch.text)}</p>`:""}<button class="small tryult" data-act="tryult" data-k="${p.key}">▷ ${tr("Preview ultimate","Xem tuyệt chiêu")}</button></details></div>`; }).join("");
  const foes = s.units.filter(u => u.side === 1).map(miniFoe).join(""), habits = habitLine(S,b.party,tr), tricks = foeSkills(s.units,tr,kw,token);
  const head = b.cup >= 0 ? `🏆 ${teamName(b.cup,tr)}` : b.kind === "town" ? t(FORMATIONS[TOWN[b.node].battle].name) : b.foes.some(f=>FOES[f].boss) ? tr("Boss fight","Đấu trùm") : tr(...region().name);
  const start = b.kind === "delve" && b.start && b.start !== "A normal start." ? t(b.start) : "";
  app.innerHTML = `<section class="muster"><h2>${head} <small class="dim">${b.cup>=0 ? tr(`Match ${b.cup+1} of 10`,`Trận ${b.cup+1}/10`) : `${tr("Foes level","Địch cấp")} ${b.lvl}`}</small></h2>
  <div class="foes">${foes}</div>
  ${[start, advice, b.cup>=0 && houseRule(b.cup,tr), isNight() && tr("Night: skills hit 30% less often.","Ban đêm: kỹ năng dễ trượt hơn 30%."), j.daily && edictText(j.daily)].filter(Boolean).map((x,i)=>`<p class="heads ${x===advice?"hot":""}">${x===advice?"⚠ ":""}${x}</p>`).join("")}
  ${stageHtml(s.units, { tiles: tilesSvg(new Set(), drop, rng2) + aimsSvg(s.units, aims) })}
  <p class="howto-line">${sel ? tr(`Tap a gold tile to move ${sel.name}, or a friend to swap. Blue tiles are within reach.`,`Chạm ô vàng để dời ${sel.name}, hoặc chạm đồng đội để đổi chỗ. Ô xanh là tầm đánh.`) : tr("Tap a hero to move them. Red lines show who each foe is after.","Chạm nhân vật để dời chỗ. Đường đỏ cho biết địch đang nhắm vào ai.")}</p>
  ${bossCard(s.units,tr,kw)}${tricks?`<details class="foeplan" ${ui.peek?.has("foes")?"open":""}><summary data-act="peek" data-id="foes">${tr("What the foes can do","Địch có chiêu gì?")}</summary>${tricks}<p class="tip">${tr("The violet bar under a foe fills up as its skill gets ready, then shows a “!”. A Silenced foe cannot use it.","Vạch tím dưới chân địch đầy và hiện dấu “!” là sắp tung chiêu. Địch bị Câm lặng thì không tung được.")}</p></details>`:""}${habits?`<p class="heads habits">${habits}</p>`:""}<div class="cards">${cards}</div>
  <div class="fightbar">${b.kind === "town" ? `<button data-act="cancelsetup">${tr("Back","Quay lại")}</button>` : `<small>${tr("If your leader falls, the journey ends.","Đội trưởng gục là hết hành trình.")}</small>`}<button class="primary" data-act="fight">${tr("Fight!","Khai chiến!")}</button></div></section>`;
  for (const id of ui.peek ?? []) { const d = document.querySelector(`.fighter[data-id="${id}"] details`); if (d) d.open = true; }
  fitStage($("#stagebox"));
}
function setupClick(e) {
  const b = ui.battle, el = e.target.closest("[data-act]"); if (!el) return false; const a = el.dataset.act;
  if (a === "peek") { const open = ui.peek ??= new Set(), id = el.dataset.id; open.has(id) ? open.delete(id) : open.add(id); return true; }
  if (a === "unit" && el.dataset.id.startsWith("p")) { const i = Number(el.dataset.id.slice(1));
    if (!b.sel) b.sel = el.dataset.id; else if (b.sel === el.dataset.id) b.sel = null; else { const x = b.party[Number(b.sel.slice(1))], y = b.party[i]; [x.col, y.col] = [y.col, x.col]; [x.row, y.row] = [y.row, x.row]; b.sel = null; }
    render(); return true; }
  if (a === "tile" && b.sel) { const c = Number(el.dataset.c), r = Number(el.dataset.r); if (c < 3 && !b.party.some(p => p.col === c && p.row === r)) { const p = b.party[Number(b.sel.slice(1))]; p.col = c; p.row = r; b.sel = null; render(); return true; } }
  return false;
}

// Turning the phone on the setup screen redraws the field in its other shape. A battle does this by itself (Replay.refit).
addEventListener("resize",()=>{ if(ui.screen==="setup" && turned() && !document.querySelector(".cutin.on,.stage.unleashed")) render(); });
// ---------- Battle ----------
let replay = null;
applyMotion();
hooks(() => { if (replay && ui.screen === "battle") { replay.paused = true; } }, () => { if (replay) replay.paused = !!replay.userPause; });
function presentationSettings(set,suffix="") {
  const labels={full:tr("Full","Đầy đủ"),short:tr("Short","Ngắn"),first:tr("First time","Lần đầu"),off:tr("Off","Tắt")};
  return `<label class="tip">${tr("Turn camera","Máy quay theo người đang đánh")} <input type="checkbox" id="camopt${suffix}" ${set.camera?"checked":""}></label>
    <label class="tip">${tr("Cut-ins","Tranh khi tung tuyệt chiêu")} <select id="cutopt${suffix}">${Object.entries(labels).map(([v,label])=>`<option value="${v}" ${set.cutin===v?"selected":""}>${label}</option>`).join("")}</select></label>`;
}
function motionSetting() {
  const pick=S.settings.motion??"auto", own=deviceStill.matches?tr("off on this device","máy này đang tắt"):tr("on on this device","máy này đang bật");
  return `<label class="tip">${tr("Animations","Hoạt họa")} <select id="motionopt">${[["auto",tr(`Same as device (${own})`,`Theo máy (${own})`)],["full",tr("Always on","Luôn bật")],["less",tr("Fewer","Bớt chuyển động")]].map(([v,n])=>`<option value="${v}" ${v===pick?"selected":""}>${n}</option>`).join("")}</select></label>`;
}
function soundSettings() {
  const set=S.settings;
  return `<label class="sound-row">${tr("Volume","Âm lượng")} <input type="range" id="volume" min="0" max="100" step="5" value="${set.volume??70}"></label>
    <label class="tip">${tr("Music","Nhạc nền")} <input type="checkbox" id="musicopt" ${set.music===false?"":"checked"}></label>
    <label class="tip">${tr("Sound effects","Hiệu ứng âm thanh")} <input type="checkbox" id="sfxopt" ${set.sfx===false?"":"checked"}></label>`;
}
const reachVI=a=>{const {min,max}=attackRange(a); return ({touch:"đánh kẻ kề bên",pole:`đâm thẳng ${min}–${max} ô, kẻ đầu tiên chặn đòn`,line:`bắn dọc hàng ${min}–${max} ô, kẻ đầu tiên chặn đòn`,arc:`ném vòng cung vào ô cách ${min}–${max}, bỏ qua vật chắn`,burst:`nổ hình dấu cộng cách ${min}–${max} ô`,sweep:"quét cả cột trước mặt"})[a.shape];};
function battleScreen() {
  const b = ui.battle, s = curSetup(), set = S.settings;
  app.innerHTML = `<h2>${tr("Battle","Trận đấu")}</h2>${stageHtml(s.units, { tiles: tilesSvg() })}
  <div class="statusbar"><span class="tag">${tr("Speed","Tốc độ")}</span><button class="small" data-act="spd" aria-pressed="${set.speed!==2}" data-v="1">1×</button><button class="small" data-act="spd" aria-pressed="${set.speed===2}" data-v="2">2×</button><button class="small" data-act="pause">⏸ ${tr("Pause","Tạm dừng")}</button><button class="small" data-act="stopb">${tr("Skip battle","Xem kết quả luôn")}</button>
  ${presentationSettings(set)}<span class="tip" id="tick"></span></div>
  <div id="status-list"></div><div class="log card" id="log" aria-live="polite"></div><div id="after"></div>`;
  fitStage($("#stagebox")); if(innerHeight<500) $("#stagebox").scrollIntoView({block:"nearest"});
  const opts = { seed: hash(J().seed + ":" + (b.node ?? b.pack?.join("")) + ":" + J().watch), night: isNight() || !!b.dark, lethal: b.lethal, headStart: b.headStart, relics: J().relics, stand: standOf(S), habits: habitsIn(S,b.party.map(p=>p.key)) };
  if(edict(J().daily)==="rush") opts.headStart={0:b.headStart?.[0]||0,1:20+(b.headStart?.[1]||0)};
  if (J().charge) opts.headStart={0:(opts.headStart?.[0]||0)+J().charge,1:opts.headStart?.[1]||0};
  if (helps(S,"winding")) opts.headStart={0:(opts.headStart?.[0]||0)+10,1:opts.headStart?.[1]||0};
  opts.storyGauge=J().personal?.choice===0;
  opts.prep=edict(J().daily)==="festival";
  const res = simulate(s, opts); b.res = res;
  replay = new Replay(app); replay.settings = S.settings; replay.reduced = reduced; replay.speed = S.settings.speed || 1;
  const log = $("#log");
  const KW = { Stunned: "Stun", Slowed: "Slow", Silenced: "Silence", Rooted: "Root", Marked: "Mark", Weakened: "Weaken", Hasted: "Haste", Warded: "Ward", Empowered: "Empower" };
  const logHtml = l => S.settings.lang==="vi" ? kw(translateLog(l)) : kw(l.replace(/\b(Stunned|Slowed|Silenced|Rooted|Marked|Weakened|Hasted|Warded|Empowered)\b/g, m => `[[${KW[m]}]]`));
  replay.play(res.frames, s.units, { onFrame: fr => {
    if(!reduced && replay.speed && fr.hurt.length) {
      const heavy=fr.kind==="ult";
      $("#stagebox").animate([{translate:"0"},{translate:heavy?"-7px 4px":"-2px 1px"},{translate:heavy?"5px -3px":"2px -1px"},{translate:"0"}],heavy?230:120);
    }
    fr.log.forEach(l => { const p = document.createElement("p"); p.innerHTML = logHtml(l); log.appendChild(p); log.scrollTop = log.scrollHeight; }); const t = $("#tick"); if (t) t.textContent = tr(`tick ${fr.tick}`,`nhịp ${fr.tick}`); } })
    .then(() => { if (!replay.cancel) finishBattle(res); });
}
function finishBattle(res) {
  const b = ui.battle, j = J(), party = res.units.filter(u => u.side === 0); let html = "", mainDied = false;
  const why = recap(curSetup(), res, { foeLevel: b.lvl, partyLevel: lvl(j.main), night: isNight() || !!b.dark }, tr);
  delete j.encounter; delete j.charge;
  b.party.forEach((p, i) => { const u = party[i]; j.hp[p.key] = u.alive ? Math.max(0.05, u.hp / u.maxHp) : 0.3; if (!u.alive) { if (b.kind === "delve") { if (u.isMain) mainDied = true; else { const d = j.delve; const noRestore = !!d.restored[p.key]; d.fallen.push({ key: p.key, noRestore }); j.party = j.party.filter(k => k !== p.key); j.bench = j.bench.filter(k => k !== p.key); if (noRestore) { d.fallen[d.fallen.length - 1].gone = true; j.deceased.push(p.key); html += `<p>${C(p.key).name} ${tr("falls again: Deceased on the spot.","gục lần nữa: qua đời tại chỗ.")}</p>`; } else html += `<p>${kw("[[Fallen]]")}: ${C(p.key).name} ${tr("is out of the fight.","rời trận.")}</p>`; } } } });
  if (mainDied) { sfx("lose"); return finishJourney(false, tr(`${C(j.main).name} fell in the ${region().name[0]} fighting `,`${C(j.main).name} gục ngã tại ${region().name[1]} khi đấu với `)+guardianName(b,t)+".",why); }
  if (res.result==="victory" ? !replay?.speed : true) sfx(res.result==="victory"?"win":"lose");
  if (res.result === "victory") { const xp = b.xp ?? battleXp(b.foes.length, b.lvl), gain = Object.fromEntries(live().map(k => [k, b.kind === "town" && !(b.cup >= 0) ? arenaXp(j.xp[k], xp, arenaLevel(S)) : xp])); if(live().some(k=>levelAt((j.xp[k]??0)+gain[k])>lvl(k))) setTimeout(()=>sfx("level"),1500);
    live().forEach(k => (j.xp[k] = (j.xp[k] ?? 0) + gain[k]));
    const closer=shareWin(S,live()), fresh=recordBeasts(S,b.foes);
    if (b.kind === "town") j.done[b.node] = true; else { const d = j.delve; b.pack.forEach(id => { const m = d.F.monsters.find(x => x.id === id); if (m) m.alive = false; }); if (b.captors) freeWick(); }
    if (b.kind === "delve") {
      j.kills=(j.kills||0)+b.foes.length;
      const quest=deed("kill"); if(quest) dlogPush(quest);
      const pool=Object.keys(RELICS).filter(k=>!j.relics.includes(k));
      const options=[];
      while (pool.length && options.length<3) options.push(pool.splice(hash(j.seed+":"+j.kills+":"+options.length)%pool.length,1)[0]);
      j.reward={xp,options,why,closer,fresh,fallen:b.party.filter(p=>!live().includes(p.key)).map(p=>p.key)};
      fillGuest(); j.watch++; updateSight(); save(); return resume();
    }
    const quest=deed("brawl"); if(quest) html+=`<p class="goal">${quest}</p>`;
    j.watch++; const most = Math.max(...Object.values(gain));
    const cup=b.cup>=0 ? cupResult(b.cup,winMatch(S,b.cup,hash(j.seed+":cup:"+b.cup)),t,tr) : "";
    html = triumph(S,live(),gain,tr("Victory!","Chiến thắng!"),most ? cup ? `+${most} XP` : `+${most} XP · ${tr(`The Arena teaches up to level ${arenaLevel(S)}.`,`Đấu trường dạy được tới cấp ${arenaLevel(S)}.`)}` : tr(`Nothing left to learn here past level ${arenaLevel(S)}. Real fights are outside town.`,`Từ cấp ${arenaLevel(S)} ở đây không còn gì để học. Muốn lên cấp nữa phải ra ngoài thị trấn.`),tr)+cup+newPages(fresh,tr)+bondNews(S,closer,tr)+html; }
  else { if (b.kind === "delve") { const d = j.delve; b.pack?.forEach(id => { const m = d.F.monsters.find(x => x.id === id); if (m && m.id!=="boss") m.alive = false; }); } if (b.kind === "town") j.node = j.prev;
    html = `<div class="card"><h3>${res.result === "defeat" ? tr("Humiliated","Muối mặt") : tr("A Standoff","Bất phân thắng bại")}</h3><p>${res.result === "defeat" ? tr("The party limps back to the last safe place, embarrassed but alive.","Cả đội tập tễnh về chỗ an toàn, xấu hổ nhưng còn sống.") : tr("Time ran out ([[Standoff]]). Both sides wander off.","Hết giờ ([[Standoff]]). Hai bên tản đi.")}</p></div>`.replace(/\[\[(.+?)\]\]/g, (_, w) => kw(`[[${w}]]`)); }
  $(".statusbar").hidden=true; $("#after").innerHTML = `${html}${whyBox(why, res.result==="victory"?tr("How it went","Trận vừa rồi"):tr("Why it was lost","Vì sao chưa thắng"))}<p><button class="primary" data-act="afterbattle">${tr("Continue","Tiếp tục")}</button></p>`; save(); $("#after").scrollIntoView({block:"nearest"});
}

// ---------- End ----------
function endScreen() {
  const j = J(), o = j.over;
  app.innerHTML = `<div class="paper card"><div class="mast">${tr("The Daily Misfortune","Vận Rủi Hằng Ngày")}</div><h2>${o.win ? tr(...(REGIONS[j.route]??REGIONS.marsh).title) : tr(`${C(j.main).name.toUpperCase()} FALLS`,`${C(j.main).name.toUpperCase()} GỤC NGÃ`)}</h2>
  ${j.personal?.stage===4 ? `<div class="finale"><h3>✦ ${tr(...chronicles[j.main].title)}</h3><button data-act="personal">${tr("Read your ending","Đọc kết cục của bạn")}</button></div>`:""}
  ${saga(S).step===3?`<div class="finale"><h3>★ ${tr("Main story","Cốt truyện chính")} · ${tr(...sagaChapter(S).title)}</h3><button class="primary" data-act="saga">${tr("Decide what happens next","Quyết định chuyện tiếp theo")}</button></div>`:""}
  ${fallCard(S,tr)}<p>${o.how}</p>${errandLetter(S,tr)}${o.why?whyBox(o.why,tr("What went wrong","Vì sao thua")):""}<h3>★ ${score(j)} · ${j.kills||0} ${tr("foes","địch")} · ${j.steps||0} ${tr("steps","bước")}</h3>${!o.win ? `<p><i>${tr("Epitaph","Văn bia")}:</i> ${o.epitaph ? o.epitaph : tr("choose how your leader is remembered:","chọn cách đội trưởng được nhớ tới:")}</p>${o.epitaph ? "" : [tr("Brave, mostly.","Dũng cảm, gần như vậy."), tr("Late, as usual.","Tới muộn, như mọi khi."), tr("Owed an apology.","Đáng được xin lỗi.")].map(e => `<button class="small" data-act="epitaph" data-e="${e}">${e}</button>`).join(" ")}` : ""}
  <h3>${tr("The Archive keeps it all","Những gì bạn giữ được")}</h3><p class="tip">${tr(`Kept: ${S.unlocked.length} heroes, their callings and your scores. Reset: levels, relics, items and the party.`,`Còn nguyên: ${S.unlocked.length} nhân vật đã mở khóa, con đường thăng tiến, cốt truyện và điểm số. Bắt đầu lại từ đầu: cấp độ, cổ vật, vật phẩm và đội hình.`)}</p>
  ${S.wary.length ? `<h3>${tr("Corrections (next journey)","Đính chính (hành trình sau)")}</h3>${(S.pendingReissue ?? []).map(k => `<p class="tip">${C(k).name} ${tr("will be reissued by the Guild (Form 7-B) and is Wary: make amends before they join you again.","sẽ trở lại ở hành trình sau nhưng còn dè chừng. Hãy làm hòa trước khi rủ họ đi tiếp.")}</p>`).join("")}` : ""}
  ${o.win && !j.daily?`<p><button class="primary" data-act="onward">${tr("Carry on with this party","Đi tiếp với đội này")}</button><br><small class="tip">${tr("Back to Mudwick, healed, keeping levels and relics. The risk stays real.","Về thị trấn, hồi đầy máu, giữ cấp độ và cổ vật. Đội trưởng vẫn có thể gục ở chuyến sau.")}</small></p>`:""}
  <p><button class="${o.win && !j.daily?"":"primary"}" data-act="newjourney">${tr("Start a new Journey","Hành trình mới")}</button></p></div>${muster()}`;
}

function showBoard(html) {
  dlgbody.innerHTML=html;
  if(!dlg.open) dlg.showModal();
  dlg.scrollTop=0;
  dlgbody.querySelector("button")?.focus({preventScroll:true});
}

function openSaga(line=0) {
  if(!sagaScript(S)) return;
  ui.dialogue={saga:true,line};
  showBoard(sagaScene(S,line,tr));
  typeOut();
}
function openFall(line=0) {
  if(!fallScript(S)) return;
  ui.dialogue={fall:true,line};
  showBoard(fallScene(S,line,tr));
  typeOut();
}
function openErrand(id,line=0) {
  if(!J() || !errandLines(id).length) return;
  ui.dialogue={errand:id,line};
  showBoard(errandScene(S,id,line,tr));
  typeOut();
}
function openBond(pair,line=0) {
  if(J().encounter || !talkOf(pair) || !live().includes(pair.split("+")[0]) || !live().includes(pair.split("+")[1])) return;
  ui.dialogue={bond:pair,line};
  showBoard(bondScene(S,pair,line,tr));
  typeOut();
}
// The banner takes you to whatever the story needs next.
function followSaga() {
  const j=J(), s=saga(S), m=meeting(S);
  if(s.step===3) return openSaga();
  if(j.over || ui.screen!=="town") return;
  if(m) { if(j.node!==m.place) { j.prev=j.node; j.node=m.place; } ui.sel=m.place; save(); render(); return openSaga(); }
  if(sagaChapter(S) && s.step===2) { ui.sel="marsh"; render(); return goTown("marsh"); }
  // Chapter III asks for witnesses, who come from the guild. After the story the ledger takes over.
  if(!sagaChapter(S) && !j.daily) return showBoard(ledgerPage(S,tr));
  ui.group??=0; showBoard(board(S,ui.group,tr));
}
function onward() {
  const j=J();
  if(!j.over?.win || j.daily) return;
  j.wins=(j.wins||0)+1; j.over=null; j.hp={}; j.done={}; j.watch+=j.watch%2===1?1:2;
  j.loc="town"; j.node=j.prev="tavern"; j.route=undefined; delete j.retreat;
  ui.screen="town"; ui.sel=null; ui.notice=tr("A night of pancakes and exaggeration. Everyone is healed.","Một đêm bánh kếp và chém gió. Cả đội hồi đầy máu.");
  save(); render();
}
function finishTale(result,tale) {
  if(!result) return;
  sfx(result.check && !result.check.ok ? "lose" : result.got.some(g=>g[0]==="relic"||g[0]==="clip") ? "chest" : "page");
  save(); showBoard(taleResult(tale,result,tr)); tumble(dlgbody,reduced);
}

function openNovel(id=J().main,stage=J().personal.stage,choice=J().personal.choice,line=0) {
  ui.dialogue={id,stage,choice,line};
  showBoard(visualNovel(id,stage,line,tr,choice));
  typeOut();
}
function typeOut() {
  const spoken=dlgbody.querySelector(".spoken");
  dlgbody.querySelector('[data-act="nextline"],[data-act="accept"],[data-act="sagago"]')?.focus({preventScroll:true});
  const text=spoken.textContent;
  spoken.onclick=()=>{
    if(spoken.dataset.read || spoken.textContent===text) turnPage(1);
    else {spoken.dataset.read="1"; spoken.textContent=text;}
  };
  if(!reduced) {
    const words=text.split(" ");
    spoken.textContent="";
    const start=performance.now();
    const reveal=now=>{
      if(!spoken.isConnected || spoken.dataset.read)return;
      const n=Math.min(words.length,1+Math.floor((now-start)/44));
      spoken.textContent=words.slice(0,n).join(" ");
      if(n<words.length)requestAnimationFrame(reveal);
    };
    requestAnimationFrame(reveal);

  }
}

function turnPage(delta) {
  const {id,stage,choice,line}=ui.dialogue;
  const next=line+delta;
  if(ui.dialogue.bond) { if(talkOf(ui.dialogue.bond).lines[next]) openBond(ui.dialogue.bond,next); return; }
  if(ui.dialogue.fall) { if(fallScript(S)?.lines[next]) openFall(next); return; }
  if(ui.dialogue.errand) { if(errandLines(ui.dialogue.errand)[next]) openErrand(ui.dialogue.errand,next); return; }
  if(ui.dialogue.saga) { if(sagaScript(S)?.lines[next]) openSaga(next); return; }
  if(next>=0 && next<lines(id,stage,tr,choice).length) openNovel(id,stage,choice,next);
}

// ---------- Another device ----------
async function openTransfer(error="") {
  dlgbody.innerHTML=transferScreen(tr,error); if(!dlg.open) dlg.showModal();
  const code=await pack(S), box=$("#mycode"); if(box) box.value=code;
}
async function copyCode() {
  const box=$("#mycode"); let ok=false;
  // Plain http pages have no clipboard, so fall back to copying the selected text.
  try { await navigator.clipboard.writeText(box.value); ok=true; }
  catch { box.focus(); box.select(); try { ok=document.execCommand("copy"); } catch {} }
  const note=$("#copied"); if(note) note.textContent=ok ? tr("Copied. Paste it on the other device.","Đã chép. Giờ bạn dán mã trên máy kia.") : tr("Press and hold the code to copy it.","Bạn nhấn giữ vào mã để chép.");
}
function fileCode() {
  const link=document.createElement("a"), url=URL.createObjectURL(new Blob([$("#mycode").value],{type:"text/plain"}));
  link.href=url; link.download=`mudwick-${today()}.txt`; link.click(); setTimeout(()=>URL.revokeObjectURL(url),2000);
}
async function readCode(text) {
  try { ui.incoming=await unpack(text); dlgbody.innerHTML=compareScreen(S,ui.incoming,tr); dlg.scrollTop=0; }
  catch(e) { openTransfer(e.message==="newer" ? "newer" : "damaged"); }
}
function swapSave(change) {
  let done=false;
  try { sessionStorage.setItem(TRIAL,"1"); done=change(); }
  catch { sessionStorage.removeItem(TRIAL); info(`<p class="warn">${tr("Storage full or unavailable. Nothing was changed.","Bộ nhớ đã đầy hoặc không dùng được. Chưa có gì thay đổi.")}</p>`); }
  if(done) location.reload();
}

// ---------- Events (clicks) ----------
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el) return; const a = el.dataset.act, j = J();
  if(el.closest(".ledger")) dlg.close();
  if(!["mv","cell","walk","enterdelve","ascend","fight","go"].includes(a)) sfx(["nextline","prevline","board","story","sidequest","inspect","book","personal","beasts","errandend"].includes(a)?"page":"tap");
  if (ui.screen === "setup" && ["unit", "tile", "peek"].includes(a)) { setupClick(e); return; }
  if(trip && a!=="cell" && a!=="walk") clearPath();
  switch (a) {
    case "board":
      ui.group=Number(el.dataset.group??ui.group??0);
      showBoard(board(S,ui.group,tr));
      break;
    case "accept-petition":
      if(accept(S,el.dataset.k)){ save(); render(); showBoard(chapter(S,el.dataset.k,tr)); }
      break;
    case "petition": {
      const place=S.petition && placeOf(S,S.petition);
      if(!place || j.loc!=="town" || j.over || j.encounter) break;
      j.prev=j.node; j.node=place; ui.sel=place; save(); render(); showBoard(chapter(S,S.petition,tr));
      break;
    }
    case "sidequest": case "story":
      showBoard(chapter(S,el.dataset.k,tr));
      break;
    case "decide": {
      const {k,step,i}=el.dataset;
      const result=decide(S,k,Number(step),Number(i));
      if (result) { save(); nav(); showBoard(chapter(S,k,tr,result)); }
      break;
    }
    case "home": ui.screen="title"; ui.notice=""; render(); break;
    case "guide": guide(); break;
    case "book": info(cupRecord(S,tr)+beastLink(S,tr)+muster()+`<h3>${tr("Guild honours","Huy hiệu hội")}</h3>${[[tr("Toll breaker","Người mở cầu"),S.history.some(h=>h.win&&h.route==="bridge")],[tr("Vault raider","Người mở hầm bạc"),S.history.some(h=>h.win&&h.route==="crypt")],[tr("Library card holder","Chủ thẻ thư viện"),S.history.some(h=>h.win&&h.route==="regret")],[tr("Editor’s nemesis","Người thắng Tổng Biên Tập"),S.history.some(h=>h.win&&h.route==="press")],[tr("Daily champion","Quán quân thử thách ngày"),S.history.some(h=>h.win&&h.daily)],[tr("Wick’s rescuer","Người cứu Wick"),S.unlocked.includes("wick")]].map(([name,won])=>`<span class="tag">${won?"★":"☆"} ${name}</span>`).join(" ")}`+scrapbook(S,tr)+`<h3>${tr("Journey records","Các hành trình đã qua")}</h3>${S.history.slice(-10).reverse().map(h=>`<p>${h.daily||"#"+h.n} · ${C(h.main).name} · ${h.win?"✓":"✕"} · ★ ${h.score??0}</p>`).join("")}`); break;
    case "daily":
    case "newjourney":
      if (S.unlocked.filter(k=>!S.wary.includes(k)).length<3) { info(`<p>${tr("Make amends until three heroes are ready.","Làm hòa để có ba nhân vật sẵn sàng.")}</p>`+muster()); break; }
      if (!j || !j.main || j.over || confirm(tr("Abandon this Journey and start a new one?","Bỏ hành trình hiện tại và chơi lại?"))) newJourney(a==="daily"?today():null);
      break;
    case "continue": resume(); break;
    case "route":
      if (!j.fork) break;
      j.route=el.dataset.k; j.fork=false;
      if(j.route==="bridge") heal(.25);
      newFloor(2); dlogPush(tr("A new floor. Reach the eastern stairs.","Tầng mới. Tìm cầu thang phía đông.")); save(); resume(); break;
    case "unswap": ui.swap=null; render(); break;
    case "prize": {
      const k=el.dataset.k;
      if (!j.reward) break;
      if (k==="heal") heal(.35);
      else if (!j.reward.options.includes(k)) break;
      else if (j.relics.length<MAX_RELICS) j.relics.push(k);
      else if (j.relics.includes(el.dataset.out)) j.relics.splice(j.relics.indexOf(el.dataset.out),1,k);
      else { ui.swap=k; render(); window.scrollTo(0,0); break; }
      ui.swap=null; j.reward=null; save(); resume(); break;
    }
    case "inspect": if(ui.screen==="pick" && j.offers.includes(el.dataset.k)) showBoard(dossier(el.dataset.k,tr)); break;
    case "main": dlg.close(); pickMain(el.dataset.k); break;
    case "personal": {
      const arc=chronicles[j.main];
      if(j.personal.stage===0 && ui.screen==="delve"){
        info(`<h2>${tr(...arc.title)}</h2><p>${tr(...arc.motive)}</p>
        <p>${tr("Return to town via the blue portal to speak with","Về thị trấn qua cổng xanh để gặp")} ${C(arc.witness).name}.</p>`);
        break;
      }
      if(j.personal.stage===0 && ui.screen==="town") {
        ui.sel=arc.place; render();
      }
      openNovel();
      break;
    }
    case "saga": followSaga(); break;
    case "sagago": if(advance(S,"talk")) { sfx("chest"); dlg.close(); save(); render(); } break;
    case "sagapick": {
      const at=saga(S).at, i=Number(el.dataset.i);
      if(!advance(S,"decide",i)) break;
      save(); render(); showBoard(sagaResult(S,at,i,tr)); sfx("ascend"); if(!reduced) confetti(dlgbody);
      break;
    }
    case "fall": openFall(); break;
    case "gift": if(leaveGift(S,el.dataset.k)) { sfx("chest"); save(); render(); showBoard(giftResult(S,tr)); if(falls(S).at===8 && !reduced) confetti(dlgbody); } break;
    case "errandend": openErrand(el.dataset.k); break;
    case "beasts": showBoard(beastBook(S,Number(el.dataset.i)||0,el.dataset.k,tr)); break;
    case "bond": openBond(el.dataset.k); break;
    case "habit": if(agree(S,el.dataset.k,el.dataset.h)) { sfx("level"); save(); showBoard(habitResult(S,el.dataset.k,tr)); } break;
    case "onward": onward(); break;
    case "tale": {
      const d=j.delve;
      if(!d || d.eventDone || !d.F.event?.every((v,i)=>v===d.pos[i])) break;
      const tale=taleOf(j), result=settleTale(S,tale,Number(el.dataset.i),roll,el.dataset.who);
      if(result) { d.eventDone=true; updateSight(); }
      finishTale(result,tale); break;
    }
    case "townscene": {
      const id=el.dataset.id;
      if(TOWN[id]?.type!=="scene" || j.loc!=="town" || j.node!==id || j.done[id] || j.over) break;
      const tale=sceneOf(j,id), result=settleTale(S,tale,Number(el.dataset.i),roll,el.dataset.who);
      if(result) { j.done[id]=true; j.watch++; }
      finishTale(result,tale); nav(); break;
    }
    case "nextline": turnPage(1); break;
    case "prevline": turnPage(-1); break;
    case "revisit":
      if(S.readEndings?.[el.dataset.k]&(1<<Number(el.dataset.i))) openNovel(el.dataset.k,4,Number(el.dataset.i));
      break;
    case "accept":
      if(progress(S,"talk",ui.sel)){
        dlg.close(); save(); render();
      }
      break;
    case "branch":
      if(progress(S,"choose",Number(el.dataset.i))){
        if(j.delve) updateSight();
        save();
        if(j.delve?.floor===lastFloor(j) && j.delve.F.exit.every((v,i)=>v===j.delve.pos[i])) { dlg.close(); arrive(); }
        else {render();openNovel();}
      }
      break;
    case "amends": dlg.close(); S.wary = S.wary.filter(k => k !== el.dataset.k); save(); render(); break;
    case "sel": ui.sel = el.dataset.id; ui.notice = ""; render(); document.querySelector(`.landmark[data-id="${ui.sel}"]`)?.focus({preventScroll:true}); if($("#place").getBoundingClientRect().top>innerHeight-180) $("#place").scrollIntoView({block:"nearest"}); break;
    case "go": goTown(el.dataset.id); break;
    case "ledger": if(ui.screen==="town" && !j.daily) showBoard(ledgerPage(S,tr)); break;
    case "cup": {
      const match=ui.screen==="town" && !j.done.brawl && cupBattle(S); if(!match) break;
      j.prev=j.node; j.node="brawl"; startSetup({...match,kind:"town",node:"brawl"}); break;
    }
    case "enterdelve": sfx("page"); enterDelve(el.dataset.region); break;
    case "advance": if(canAdvance(S,el.dataset.k) && live().includes(el.dataset.k)) showBoard(crossroads(el.dataset.k,tr,S.oldAdvances?.[el.dataset.k]!==undefined)); break;
    case "ascend": {
      const {k,i}=el.dataset;
      if(!canAdvance(S,k) || !["0","1"].includes(i)) break;
      (S.advances??={})[k]=Number(i);
      save(); render(); showBoard(ascended(k,Number(i),tr)); sfx("ascend"); if(!reduced) confetti(dlgbody);
      break;
    }
    case "join":
    case "hire":
      if(recruit(j,el.dataset.k,el.dataset.swap)){
        dlg.close(); save(); render();
        if(j.party.length===2 || a==="join") window.scrollTo(0,0);
      }
      break;
    case "bench": { const k = el.dataset.k; j.party = j.party.filter(x => x !== k); j.bench.push(k); save(); render(); break; }
    case "opt": chooseOption(el.dataset.id,Number(el.dataset.i),el.dataset.who); break;
    case "closedlg": dlg.close(); render(); break;
    case "transfer": openTransfer(); break;
    case "copycode": copyCode(); break;
    case "filecode": fileCode(); break;
    case "pickfile": $("#codefile").click(); break;
    case "readcode": readCode($("#theircode").value); break;
    case "usecode": if(ui.incoming) swapSave(()=>{ replaceSave({...ui.incoming,settings:{...S.settings}}); return true; }); break;
    case "oldsave": swapSave(bringBack); break;
    case "settings": dlgbody.innerHTML = `<h2>${tr("Settings","Cài đặt")}</h2><p class="tip">${tr("Sound and battle display. They never change a result.","Chỉnh âm thanh và cách xem trận đấu. Không làm thay đổi thắng thua.")}</p>${soundSettings()}${motionSetting()}${presentationSettings(S.settings,"2")}<p><button data-act="transfer">⇄ ${tr("Play on another device","Chơi tiếp trên máy khác")}</button></p><p><button class="primary" data-act="closedlg">${tr("Done","Xong")}</button></p>`; dlg.showModal(); break;
    case "mv": moveParty(Number(el.dataset.dx), Number(el.dataset.dy)); break;
    case "cell": if(swiped && e.detail) break; tapTile(Number(el.dataset.x),Number(el.dataset.y)); break;
    case "walk": walk(); break;
    case "zoom": zoom=!zoom; render(); break;
    case "cancelwalk": break;
    case "retreat": { const d = j.delve, fall = d.fallen.filter(f => !f.gone); dlgbody.innerHTML = `<h2>${tr("Retreat","Rút lui")}</h2><p>${tr("You leave through the blue portal. XP, relics and loot are kept. It costs a watch.","Bạn ra khỏi đây qua cổng xanh. XP, cổ vật và đồ nhặt được vẫn giữ. Tốn một buổi.")}</p>${fall.length ? `<p class="warn">${tr("Fallen companions will be gone for this journey","Đồng đội đã gục sẽ rời hành trình này")}: ${fall.map(f => C(f.key).name).join(", ")}.</p>` : ""}<p><button class="primary" data-act="doretreat">${tr("Retreat","Rút lui")}</button> <button data-act="closedlg">${tr("Stay","Ở lại")}</button></p>`; dlg.showModal(); break; }
    case "doretreat": dlg.close(); leaveDelve(true); j.node = "tavern"; save(); render(); break;
    case "restore": { const d = j.delve, k = el.dataset.k; const f = d.fallen.find(x => x.key === k && !x.gone); d.fallen = d.fallen.filter(x => x !== f); d.restored[k] = true; j.hp[k] = 0.5; if (j.party.length < 2) j.party.push(k); else j.bench.push(k); d.altarUsed = true; sfx("ascend"); dlogPush(`${C(k).name} ${tr("is restored at half HP. (Clause 7)","sống lại với nửa máu. (Điều 7)")}`); dlg.close(); save(); render(); break; }
    case "declinealtar": dlg.close(); save(); render(); break;
    case "rescue": { dlg.close(); const d = j.delve, how = el.dataset.how ?? "quiet"; const c = attempt(j, "nimble", 6, (hash(j.seed + ":rescue") % 6) + 1, el.dataset.who), r = `${C(c.who).name}: 🎲 ${c.die}${c.mod ? ` + ${c.mod} = ${c.total}` : ""}`;
      if (how === "quiet" && c.ok) { dlogPush(`${r}. `+tr("The net comes loose without a sound.","Tấm lưới tuột ra không một tiếng động.")); freeWick(); save(); render(); }
      else { if (how === "quiet") dlogPush(`${r}. `+tr("The captors wake!","Bọn canh giữ tỉnh dậy!")); startSetup({ foes: ["netter", "netter"], lvl: 1, kind: "delve", pack: [], captors: true, headStart: how === "quiet" ? { 0: 0, 1: 30 } : { 0: 0, 1: 0 }, start: "Frog Captors." }); } break; }
    case "style": { const k = el.dataset.k; j.styles[k] = Number(el.dataset.i); const p = ui.battle.party.find(x => x.key === k); p.styleIndex = Number(el.dataset.i); const h = C(k).styles[p.styleIndex].home; if (!ui.battle.party.some(q => q !== p && q.col === h[0] && q.row === h[1])) { p.col = h[0]; p.row = h[1]; } render(); break; }
    case "tryult": {
      const key=el.dataset.k, hero=C(key);
      if(ui.screen!=="setup" || $("#cutin").classList.contains("on")) break;
      $("#stagebox").scrollIntoView({block:"center"});
      replay=new Replay(app);
      replay.settings=S.settings; replay.reduced=reduced;
      const caster=curSetup().units.find(u=>u.key===key);
      replay.showcase({...hero.ult,key,who:hero.name,branchIndex:caster.branchIndex,branch:caster.branch?.name},curSetup().units.map(u=>u.id===caster.id?caster:u),caster);
      break;
    }
    case "fight": sfx("alarm"); save(); ui.screen = "battle"; render(); break;
    case "cancelsetup": delete j.encounter; ui.screen = "town"; j.node = j.prev; save(); render(); break;
    case "motionon": S.settings.motion="full"; applyMotion(); save(); render(); break;
    case "spd": document.querySelectorAll('[data-act="spd"]').forEach(btn=>btn.setAttribute("aria-pressed",btn===el)); S.settings.speed = Number(el.dataset.v); if (replay) replay.speed = S.settings.speed; save(); break;
    case "pause": if (replay) { replay.userPause = !replay.userPause; replay.paused = replay.userPause; el.textContent = replay.userPause ? tr("▶ Resume","▶ Tiếp tục") : tr("⏸ Pause","⏸ Tạm dừng"); } break;
    case "stopb": if (replay) { replay.userPause=false; replay.speed = 0; replay.skipCut = true; replay.paused = false; } break;
    case "afterbattle": { const b = ui.battle; ui.screen = j.loc === "delve" ? "delve" : "town"; if (b.kind === "delve") fillGuest(); render(); break; }
    
    case "epitaph": j.over.epitaph = el.dataset.e; save(); render(); break;
  }
});
document.addEventListener("change", e => {
  if (e.target.id === "codefile" && e.target.files[0]) e.target.files[0].text().then(readCode);
  if (e.target.id === "lang") { S.settings.lang = e.target.value; setLang(S.settings.lang); localize(S.settings.lang); save(); render(); }
  if (e.target.id === "musicopt") { S.settings.music = e.target.checked; configure(S.settings); save(); }
  if (e.target.id === "sfxopt") { S.settings.sfx = e.target.checked; configure(S.settings); save(); sfx("chest"); }
  if (e.target.id === "volume") { S.settings.volume = Number(e.target.value); configure(S.settings); save(); sfx("chest"); }
  if (e.target.id === "motionopt") { if(e.target.value==="auto") delete S.settings.motion; else S.settings.motion=e.target.value; applyMotion(); save(); if(ui.screen==="title") render(); }
  if (e.target.id === "camopt") { S.settings.camera = e.target.checked; save(); }
  if (e.target.id === "cutopt") { S.settings.cutin = e.target.value; save(); }
  if (e.target.id === "cutopt2") { S.settings.cutin = e.target.value; save(); }
  if (e.target.id === "camopt2") { S.settings.camera = e.target.checked; save(); }
});
document.addEventListener("keydown", e => {
  if(dlg.open && dlgbody.querySelector(".novel")){
    if(e.key==="ArrowRight") { e.preventDefault(); turnPage(1); }
    if(e.key==="ArrowLeft")turnPage(-1);
    return;
  }
  if(replay && ui.screen==="setup" && $("#cutin")?.classList.contains("on") && [" ","Escape"].includes(e.key)){replay.skipCut=true; e.preventDefault(); return;}
  if (replay && ui.screen === "battle" && (e.key === " " || e.key === "Escape")) { if (replay) { replay.skipCut = true; if (e.key === "Escape") { replay.speed = 0; replay.paused = false; } } e.preventDefault(); return; }
  if (ui.screen==="delve" && !dlg.open && e.target.tagName!=="SELECT") {
    if(e.key==="Escape") clearPath();
    if((e.key==="Enter" || e.key===" ") && e.target.matches(".cell.path")) { e.preventDefault(); e.target.click(); return; }
    const m = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[e.key]; if (m) { e.preventDefault(); clearPath(); moveParty(...m); } }
});
document.addEventListener("click", e => { if (e.target.closest("#cutin")) replay && (replay.skipCut = true); });
dlg.addEventListener("cancel",()=>{ if (ui.screen==="town") render(); });
try { resume(); sessionStorage.removeItem(TRIAL); }
catch(e) { if(!undoTrial()) throw e; }
if (["localhost","127.0.0.1"].includes(location.hostname)) window.__p = { nowPlaying, S: () => S, ui: () => ui, J, moveParty, startDelveBattle, enterDelve, finishJourney, save, render };
