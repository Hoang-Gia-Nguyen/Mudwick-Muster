import { beginChronicle, chronicles, progress } from "./engine/chronicle.js";
import { actors, dossier, lines, tracker, visualNovel } from "./novel.js";
import { splash, setDouble } from "./ultimate.js";
import { icon } from "./icons.js";
import { townMap, placeNames } from "./town-map.js";
import { previewTownEvent, settleTownEvent } from "./engine/town.js";
import { board, chapter, quickPair, sideLog } from "./board.js";
import { confetti } from "./scene.js";
import { accept, notify, placeOf } from "./engine/petition.js";
import { decide } from "./engine/stories.js";
import { draw, recruit } from "./engine/party.js";
import { CHARACTERS, CLASSES, ROLES, UNLOCK_HINT, FOES, FORMATIONS, TOWN, ITEMS, RELICS, MAX_RELICS, matches, STATUS } from "./data.js";
import { buildSetup, simulate, firstTargets, foeAims, rangeTiles, describeShape, attackRange } from "./sim.js";
import { encounterIntro, animateWalk, mapKey, markLine, pathMap, spoilKey, stopName, stopText } from "./crawl.js";
import { relicArt } from "./relic-art.js";
import { genMap, poolOf, enter, step, look, nexts, nodeOf, sightRadius } from "./path.js";
import { turned, stageHtml, tilesSvg, aimsSvg, fitStage, Replay, preload, preloadFoes, preloadScenes, token } from "./stage.js";
import { kw, hooks, setLang, label } from "./kw.js";
import { TRAITS } from "./content/traits.js";
import { REGIONS, lastFloor, regionOf, mixed, hosts } from "./engine/regions.js";
import { sulking, spotOf, makeAmends, ready, SORRY } from "./engine/amends.js";
import { GRUDGES } from "./content/story/amends.js";
import { fireIdeas, byTheFire, GUARD, LIGHT, NIBBLE, HARD, FAR } from "./engine/fire.js";
import { CAMPFIRE, FIRESIDES } from "./content/story/fire.js";
import { rehearse, mood, shift } from "./engine/rehearse.js";
import { LAST_WORDS } from "./content/story/lastwords.js";
import { DARES, dareAt, dareUp, dareStars, seal } from "./engine/dares.js";
import { campIdea, useCamp, NURSE, NAP, TUTOR } from "./engine/camp.js";
import { worldMap, sceneArt, triumph, crossroads, ascended, lastPicture, canAdvance, rank, ahead, guardianName } from "./screens.js";
import { evenLevels, levelAt, battleXp, arenaXp, joinLevel, catchUp, CATCH_UP } from "./engine/levels.js";
import { CUP } from "./content/story/cup.js";
import { arenaLevel, cupBattle, practice, winMatch } from "./engine/cup.js";
import { ledgerButton, ledgerPage, nextUp } from "./ledger-ui.js";
import { cupCard, cupRecord, cupResult, houseRule, teamName } from "./cup-ui.js";
import { checkOption, checkRule, checkSum, tumble } from "./checks-ui.js";
import { testers, attempt, knock, LESSON } from "./engine/checks.js";
import { falls, recordFall, fallScript, leaveGift, openGift, standOf } from "./engine/falls.js";
import { fallScene, fallCard, giftResult } from "./falls-ui.js";
import { shareWin, agree, habitsIn, talkOf } from "./engine/bonds.js";
import { bondStrip, bondScene, bondNews, habitResult, habitLine } from "./bonds-ui.js";
import { GIFTS } from "./content/story/falls.js";
import { lesson } from "./engine/lesson.js";
import { threats, threatLine, leaderAdvice, lessonLine, recap, whyBox, bossCard, foeSkills } from "./insight.js";
import { localize } from "./locale.js";
import { recordBeasts, errandJourney, errandExpedition, helps } from "./engine/errands.js";
import { errandLetter, errandScene, errandLines, newPages, beastBook, beastLink } from "./errands-ui.js";
import { saga, advance, chapter as sagaChapter, meeting, regionOpen, startJourney, startExpedition } from "./engine/saga.js";
import { sceneOf, taleOf, previewTale, settleTale } from "./engine/tales.js";
import { sagaBanner, sagaGoal, personFor, frontPage, sagaScript, sagaScene, sagaResult, taleCard, taleResult, scrapbook, gainText } from "./saga-ui.js";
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
  catch { ui.notice=tr("This browser could not save the game. Your progress will be lost when you close the page.","Trình duyệt này không lưu được. Nếu đóng trang, bạn sẽ mất tiến trình đang chơi."); }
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
  const j = J(); if (j.over) return; j.over = { win, how, why, epitaph: null, at:win ? REGIONS[j.route] ? j.route : "marsh" : regionOf(j), foe:win ? null : ui.battle?.foes?.[0] ?? null }; delete j.encounter;
  if (win) j.over.seal=seal(S);
  if (!win) { S.wary.push(j.main); recordFall(S,ui.battle?.foes??[],j.route==="crypt"?"inspector":region().art?"expedition":j.delve?.region??"marsh"); }
  j.deceased.forEach(k => { if (!S.wary.includes(k) && k !== "journeyman") S.wary.push(k); });
  S.pendingReissue = [...(!win ? [j.main] : []), ...j.deceased.filter(k => k !== "journeyman")];
  const told=win && advance(S,"region",REGIONS[j.route] ? j.route : "marsh");
  S.history.push({ daily:j.daily, score:score(j), route:j.route, n: ++S.journeys, main: j.main, win, how }); ui.screen = "end"; dlg.open && dlg.close(); save(); render();
  if(j.personal?.stage===4) openNovel();
  else if(told && !reduced) openSaga();
}

// ---------- chrome ----------
// Every screen puts itself in place. The browser's own memory of the scroll position would undo that after a reload.
history.scrollRestoration="manual";
function nav() {
  const j = J(), set = S.settings, home = ui.screen === "title", playing = ui.screen === "battle";
  document.body.dataset.screen = ui.screen;
  document.body.classList.toggle("marsh", Boolean(j?.delve && !home));
  document.body.classList.toggle("regret", Boolean(j?.delve && !home && regionOf(j)==="regret"));
  document.body.classList.toggle("press", Boolean(j?.delve && !home && regionOf(j)==="press"));
  const background=j?.delve && !home && (region().art ?? region().scene);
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
  const changed = document.body.dataset.screen !== ui.screen;
  nav(); document.body.classList.toggle("night", !!J()?.main && (isNight() || !!ui.battle?.dark && ["setup","battle"].includes(ui.screen)));
  ({ title, pick, town: townScreen, delve: delveScreen, setup, battle: battleScreen, end: endScreen, reward, route })[ui.screen]();
  if (ui.notice) { const n = document.createElement("div"); n.className = "card note"; n.setAttribute("role", "status"); n.innerHTML = kw(ui.notice); app.prepend(n); }
  if (changed) { window.scrollTo(0, 0); app.focus({preventScroll:true}); }
  if (ui.screen === "delve") showStops(changed);
}
const edicts = ["fog","rush","festival"];
const edict = date => date && edicts[Math.floor(Date.parse(date)/86400000)%edicts.length];
const edictText = date => ({
  fog:tr("Thick fog: you see one stop less far ahead.","Sương dày: bạn nhìn trước được ít hơn 1 chặng."),
  rush:tr("Ambush: foes act sooner at the start of every fight.","Phục kích: đầu trận nào địch cũng được ra tay sớm hơn."),
  festival:tr("Festival: the party starts every fight with 25 ultimate gauge.","Lễ hội: cả đội vào trận với sẵn 25 điểm tuyệt chiêu.")
})[edict(date)];
const today = () => new Date().toISOString().slice(0,10);
const score = j => Math.max(0, (j.over?.win ? 1000 : 0) + (j.kills || 0)*80 + (j.route==="crypt" && j.over?.win ? 350 : 0) + (j.over?.win ? (REGIONS[j.route]?.bonus ?? 0) + (j.up ?? 0)*80 : 0) + dareStars(j) + (j.wins || 0)*500 + (j.rescued ? 250 : 0) - (j.steps || 0)*2 - j.watch*5);
function title() {
  const active = J() && !J().over;
  const best = Math.max(0,...S.history.filter(h=>h.daily===today()).map(h=>h.score));
  app.innerHTML = `<section class="cover">
    <div class="sparks" aria-hidden="true">${Array.from({length:28},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${i*.76}s;animation-duration:${6+i%7}s"></i>`).join("")}</div>
    <div class="menu"><div class="edition">✦　${tr("The Daily Misfortune","Vận Rủi Hằng Ngày")}　✦</div>
    <h2>Mudwick<br><span>Muster</span></h2>
    <p>${tr("Three unlikely heroes and one unpaid toll.","Ba anh hùng bất đắc dĩ và một món nợ qua cầu.")}</p>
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
  <li>${tr("Pick a leader, then hire two allies for free at the tavern. If the leader falls, the journey ends. Once per battle the leader gets a second wind while a friend is still standing.","Chọn đội trưởng rồi tuyển hai đồng đội miễn phí ở quán rượu. Nếu đội trưởng gục ngã thì hành trình kết thúc. Mỗi trận đội trưởng được gượng dậy một lần, nếu còn đồng đội đứng vững.")}</li>
  <li>${tr("★ is the main story: three chapters about a newspaper that prints bad news before it happens. It is kept even when a journey ends. Tap its banner and you go straight to the next step.","★ là cốt truyện chính: ba chương về tờ báo in tin xấu trước khi nó xảy ra. Tiến độ được giữ kể cả khi hành trình kết thúc. Chạm vào bảng ★ để tới thẳng việc tiếp theo.")}</li>
  <li>${tr("✦ is your leader’s own story, different for each leader. ◆ is a guild quest line in 3 steps: meet a hero, prove yourself, finish their story to unlock them for good. Finished friends also vouch for you in the main story. ☾ Losing opens a story of its own, with a gift for the next journey. ♥ Heroes who win together grow closer: let them talk, then pick a habit they use in battle.","✦ là chuyện riêng của đội trưởng, mỗi người một chuyện. ◆ là nhiệm vụ hội gồm 3 bước: gặp nhân vật, lập công, kết thúc câu chuyện để mở khóa họ vĩnh viễn. Những người bạn này còn làm chứng cho bạn trong cốt truyện chính. ☾ là chuyện chỉ mở ra khi bạn thua, kèm một món quà cho hành trình sau. ♥ Ai hay thắng trận cùng nhau sẽ thân nhau hơn: cho họ nói chuyện rồi chọn một thói quen phối hợp khi đánh.")}</li>
  <li>${tr(`🎲 In a dice check you choose who tries: trade and level both add to the roll. Practise in the Arena: nobody is lost there, and it teaches up to level ${arenaLevel(S)}. Pick a style, tap a hero then a tile to move. Red lines show who the enemy is aiming at. Battles play automatically. The inn heals everyone.`,`🎲 Khi phải tung xúc xắc, bạn chọn ai thử: nghề hợp và cấp cao sẽ được cộng điểm. Đấu thử ở Đấu trường: thua cũng không mất ai, luyện được tới cấp ${arenaLevel(S)}. Chọn lối đánh, chạm nhân vật rồi chạm ô để dời chỗ. Đường đỏ cho biết địch nhắm vào ai. Trận đấu tự diễn ra. Nhà trọ hồi máu cho cả đội.`)}</li>
  <li>${tr("An expedition is a map of forking paths. Tap a stop to see what waits there, tap again to go. You never turn back, so plan the road: fights give XP and prizes, tough ones give more, rest stops heal or bring back the fallen, chests hold relics. The guardian waits at the end.","Mỗi chuyến thám hiểm là một bản đồ rẽ nhánh. Chạm một chặng để xem ở đó có gì, chạm lần nữa để đi. Không quay đầu được nên hãy tính trước: đánh quái được XP và phần thưởng, quái mạnh cho nhiều hơn, trạm nghỉ để hồi máu hoặc gọi người đã gục dậy, rương có cổ vật. Trùm đợi ở cuối đường.")}</li>
  <li>${tr("Win fights to level up. At level 10 a hero Advances: choose one of two callings, for good. They go on to level 20, with a boost at 15 and 20. From level 4 the gate map can set foes to your own level for more XP. The gate also leads to the Crypt of Mild Regret, a harder three-floor region.","Thắng trận để lên cấp. Đạt cấp 10, nhân vật được Thăng tiến: chọn một trong hai con đường, vĩnh viễn. Sau đó vẫn lên tiếp tới cấp 20, cấp 15 và 20 được thêm sức mạnh. Từ cấp 4, bạn có thể chọn “Quái ngang sức” ở bản đồ cổng thành để được nhiều XP hơn. Từ cổng còn đi được tới Hầm Mộ Hối Tiếc Nhẹ, vùng ba tầng khó hơn.")}</li>
  <li>${tr("Relics are rare. You find them in tough fights, on guardians, in chests, behind iron doors and in a few meetings. “Works well with” shows which ones help each other. You can carry five, and after that you have to give one up to take another. Daily mode repeats the same map until midnight UTC with tougher enemies.","Cổ vật rất hiếm. Bạn tìm được chúng khi thắng quái mạnh và trùm, trong rương, sau cửa sắt và ở vài chuyện dọc đường. Dòng “Hợp với” cho biết những món nào hỗ trợ nhau. Bạn mang được tối đa 5 món, muốn lấy thêm thì phải bỏ lại một món. Thử thách ngày có địch mạnh hơn và đổi bản đồ lúc 7 giờ sáng giờ Việt Nam.")}</li></ol>
  <p>★ ${tr("How ★ is counted: a cleared expedition gives 1,000, the guild vault 350, a rescue 250 and each foe 80. Every stop you walk costs 2 and every watch costs 5. Your save stays in this browser. To play on another device, get a code in Settings.","Cách tính điểm ★: về đích được 1.000, vào hầm bạc được 350, giải cứu được 250 và mỗi địch hạ được 80. Mỗi chặng đã đi trừ 2, mỗi buổi trôi qua trừ 5. Tiến độ được lưu ngay trên trình duyệt này. Muốn chơi tiếp ở máy khác, bạn lấy mã trong Cài đặt.")}</p>`);
}
// The third idea after an ordinary win: [mark, name, what it does, line for the log].
function campCard({id,who}) {
  const name=who && !who.includes("+") ? C(who).name : "", pair=who?.includes("+") ? who.split("+").map(k=>C(k).name) : ["",""], pct=Math.round((J().hp[who]??1)*100);
  return ({
    nurse:["✚",tr(`Look after ${name}`,`Chăm riêng ${name}`),tr(`They have ${pct}% HP left. This heals ${NURSE*100}%, but only for them.`,`${name} chỉ còn ${pct}% máu. Một mình ${name} được hồi ${NURSE*100}% máu.`),tr(`${name} is bandaged up.`,`${name} đã được băng bó.`)],
    spark:["⚡",tr("Warm up properly","Khởi động thật kỹ"),tr("Your party moves sooner in the next fight.","Trận tới phe mình được ra tay sớm hơn."),tr("Everyone is warmed up.","Cả đội đã nóng người.")],
    scout:["◎",tr("Climb a tree","Trèo cây nhìn đường"),tr("You see 1 stop farther until the end of this floor.","Nhìn trước thêm 1 chặng tới hết tầng này."),tr("The road ahead is clearer.","Đường phía trước đã rõ hơn.")],
    dawn:["☀",tr("Wait for morning","Đợi trời sáng"),tr(`Night turns to day and everyone heals ${NAP*100}%. Costs 1 watch.`,`Đêm chuyển thành ngày, cả đội hồi ${NAP*100}% máu. Tốn 1 buổi.`),tr("The sun is up.","Trời sáng rồi.")],
    tutor:["✎",tr(`Teach ${name}`,`Kèm riêng ${name}`),tr(`The hero with the lowest level gains ${TUTOR*J().reward.drill} XP.`,`Người đang kém cấp nhất nhận ${TUTOR*J().reward.drill} XP.`),tr(`${name} took notes.`,`${name} đã chép bài đầy đủ.`)],
    tales:["♥",tr("Swap stories","Ngồi kể chuyện"),tr(`${pair[0]} and ${pair[1]} grow closer, as if they had won once more together.`,`${pair[0]} và ${pair[1]} thân nhau hơn, như vừa thắng chung thêm một trận.`),tr(`${pair[0]} and ${pair[1]} laughed for an hour.`,`${pair[0]} và ${pair[1]} cười suốt cả tiếng.`)]
  })[id];
}
function reward() {
  const j = J(), full = j.relics.length >= MAX_RELICS, felled=(j.reward.felled??[]).filter(k=>LAST_WORDS[k]), fit=live().every(k=>hpOf(k)>=.995);
  const relic = (k, extra, note="") => `<button class="opt relic-pick" data-act="prize" data-k="${k}" ${extra}>${relicArt(k,"84px")}<span><b>${t(RELICS[k].name)}</b><small>${kw(t(RELICS[k].text))}</small>${note}</span></button>`;
  const why = j.reward.loot ? "" : whyBox(j.reward.why, tr("How it went","Trận vừa rồi"));
  if (ui.swap && j.reward.options.includes(ui.swap)) { app.innerHTML = `<section class="choice"><h2>${tr("Your relic shelf is full","Túi cổ vật đã đầy")}</h2>
    <p>${tr("Which one do you leave behind for","Bạn bỏ món nào để lấy")} <b>${t(RELICS[ui.swap].name)}</b>?</p>
    ${j.relics.map(k => `<button class="opt relic-pick" data-act="prize" data-k="${ui.swap}" data-out="${k}">${relicArt(k,"64px")}<span><b>✕ ${t(RELICS[k].name)}</b><small>${kw(t(RELICS[k].text))}</small></span></button>`).join("")}
    <button class="opt" data-act="unswap">‹　${tr("Pick something else","Chọn món khác")}</button></section>`; return; }
  // Nobody needs supper at full health, so it goes last then.
  const supper=`<button class="opt" data-act="prize" data-k="heal">♥　${tr("Hot supper","Bữa tối nóng hổi")}<small>${fit?tr("Everyone is already at full HP.","Cả đội đang đầy máu rồi."):tr("Everyone heals 35% HP.","Cả đội hồi 35% máu.")}</small></button>`;
  app.innerHTML = `<section class="choice">${j.reward.loot ? `<h2>${j.reward.loot==="vault"?tr("The iron door swings open","Cánh cửa sắt mở ra"):tr("The chest opens","Chiếc rương mở ra")}</h2>` : triumph(S,live(),j.reward.xp,felled.length?tr("Boss beaten!","Hạ trùm rồi!"):tr("Victory!","Chiến thắng!"),`+${j.reward.xp} XP`,tr,felled)}
  ${j.reward.fallen?.length?`<p class="warn">${tr("Fallen","Đã gục ngã")} · ${j.reward.fallen.map(k=>C(k).name).join(", ")}</p>`:""}${j.reward.loot?"":bondNews(S,j.reward.closer,tr)+newPages(j.reward.fresh,tr)}${j.reward.spoils==="feast"?`<p class="good">♥ ${tr("There was food here, and everyone healed 25%.","Ở đây có đồ ăn, cả đội hồi 25% máu.")}</p>`:j.reward.spoils==="spark"?`<p class="good">⚡ ${tr("Everyone is in high spirits, so your party moves sooner in the next fight.","Cả đội đang hăng nên trận sau được ra tay sớm hơn.")}</p>`:j.reward.spoils==="lesson"?`<p class="good">▲ ${tr("A good lesson: 50% more XP included.","Trận này dạy được nhiều điều: đã cộng thêm 50% XP.")}</p>`:""}${why}
  <h3>${j.reward.options.length?tr("A relic! Choose one prize","Có cổ vật! Chọn một phần thưởng"):tr("Choose what to do next","Chọn việc làm tiếp theo")}${full&&j.reward.options.length?` <small>${tr("(relic shelf full: swap one)","(túi đầy: phải đổi một món)")}</small>`:""}</h3>
  ${j.reward.options.map(k=>{ const with_=matches(k,j.relics); return relic(k,"",with_.length?`<small class="fits">⇄ ${tr("Works well with","Hợp với")} ${with_.map(x=>t(RELICS[x].name)).join(", ")}</small>`:""); }).join("")}
  ${fit?"":supper}
  ${j.reward.drill?`<button class="opt" data-act="prize" data-k="drill">▲　${tr("Talk the fight over","Ngồi lại rút kinh nghiệm")}<small>+${j.reward.drill} XP ${tr("for everyone","cho cả đội")}</small></button>`:""}
  ${j.reward.camp?(([mark,name,text])=>`<button class="opt camp" data-act="prize" data-k="camp">${mark}　${name}<small>${text}</small></button>`)(campCard(j.reward.camp)):""}${fit?supper:""}</section>`;
  if(felled.length && !reduced && ui.cheered!==j.reward.xp+j.seed+j.kills) { ui.cheered=j.reward.xp+j.seed+j.kills; confetti($(".triumph")); }
}
function route() {
  app.innerHTML = `<section class="choice"><h2>${tr("The bridge forks","Cầu rẽ hai ngả")}</h2><p>${tr("You can only take one road, and there is no way back.","Bạn chỉ được chọn một đường và không quay lại được.")}</p>
  <button class="opt" data-act="route" data-k="bridge">${token("troll","76px")}${tr("Toll bridge","Cầu thu phí")}<small>${tr("Everyone heals 25%. You will face the Toll Troll and the beasts of the marsh.","Cả đội hồi 25% máu. Bạn sẽ đối đầu Troll Thu Phí và thú đầm lầy.")}</small></button>
  <button class="opt" data-act="route" data-k="crypt">${token("inspector","76px")}${tr("Guild vault","Hầm bạc")} · +350 ★<small>${tr("Nobody heals. The Inspector and her clerks have 30% more HP.","Cả đội không được hồi máu. Thanh Tra và thuộc hạ có thêm 30% máu.")}</small></button></section>`;
}
function heal(amount) {
  for (const k of live()) J().hp[k] = Math.min(1,hpOf(k)+amount);
}
function resume() {
  const j=J(); if(j) oldMaze();
  beginChronicle(S);
  if(j?.encounter && !j.over) {
    ui.battle=j.encounter; ui.screen="setup"; ui.notice=""; return render();
  }
  ui.screen = !j ? "title" : j.over ? "end" : j.reward ? "reward" : j.fork ? "route" : !j.main ? "pick" : j.delve ? "delve" : "town";
  ui.sel = null; ui.notice = "";
  render();
}
const placeOfHero=k=>tr(TOWN[spotOf(k)].name,placeNames[spotOf(k)][1]);
// The quarrel, face to face, and then how it ended.
function sulkScene(k,done) {
  const say=GRUDGES[C(k).cls], where=placeOfHero(k), end=done?.check ? done.check.ok ? tr("The words come out right the first time.","Lời xin lỗi nói ra trúng ngay lần đầu.") : tr("The words come out wrong. You sit and listen for a whole watch, and that turns out to be what was needed.","Lời xin lỗi nói ra lộn xộn. Bạn ngồi nghe mắng cả buổi, hóa ra họ chỉ cần có thế.") : tr("Two bowls of stew, one long silence, then a joke. It works.","Hai bát thịt hầm, một hồi im lặng, rồi một câu đùa. Thế là xong.");
  return `<section class="sulk"><p class="tip">${where}</p><h2>${done?tr("Friends again","Làm hòa rồi"):tr(`${C(k).name} is still upset`,`${C(k).name} vẫn còn giận`)}</h2>${actors(J().main,k,k)}
    ${done?.check?checkSum(done.check,tr):""}${done?`<p>${end}</p>`:""}<blockquote>“${tr(...(done?say.warm:say.hurt))}”</blockquote>
    ${done?`<p class="goal">${done.joined?tr(`${C(k).name} joins your party.`,`${C(k).name} vào đội luôn.`):tr(`${C(k).name} is on the bench. Swap them in at the tavern or the ferry.`,`${C(k).name} đang chờ ở ghế dự bị. Tới quán rượu hoặc bến phà để đổi người.`)}</p><button class="primary" data-act="closedlg">${tr("Good to have you back","Mừng bạn trở lại")}</button>`
    :`${checkOption(tr("You say you are sorry. If it goes well, it takes no time. If it does not, it costs 1 watch.","Bạn nói lời xin lỗi. Nếu suôn sẻ thì không tốn buổi nào, nếu không thì tốn 1 buổi."),{skill:"charm",need:SORRY,allowed:true,testers:testers(J(),"charm",SORRY)},"sorry",0,tr,"",k)}
    <button class="opt" data-act="dinner" data-id="${k}">${tr("Buy them dinner","Mời một bữa tối")}<small>${tr(`This always works. It costs 1 watch and brings them closer to ${C(J().main).name}.`,`Cách này chắc chắn thành công. Tốn 1 buổi, đổi lại họ sẽ thân với ${C(J().main).name} hơn.`)}</small></button>`}</section>`;
}
function muster() { // Muster Book: unlocked, locked silhouettes, Wary
  const locked = Object.keys(UNLOCK_HINT).filter(k => !S.unlocked.includes(k));
  return `<div class="card left"><h3>${tr("Muster book","Sổ nhân vật")} <span class="tip" style="display:block">${tr(`${S.unlocked.length} unlocked · ${S.journeys} journeys`,`${S.unlocked.length} người đã mở khóa · ${S.journeys} hành trình`)}</span></h3>
  <div class="roster">${S.unlocked.map(k => `<div class="pc ${S.wary.includes(k) ? "wary" : ""}">${face(k)}<b>${C(k).name}</b><br>${chip(k)}${[0,1].filter(i=>S.readEndings?.[k]&(1<<i)).map(i=>`<button class="small" data-act="revisit" data-k="${k}" data-i="${i}">✦ ${tr("Ending","Kết cục")} ${i+1}</button>`).join("")}${S.wary.includes(k) ? `<br><span class="tag">${tr("Wary","Đang dè chừng")}</span> ${ready(S)<3 ? `<button class="small" data-act="amends" data-k="${k}">${tr("Make amends","Làm hòa")}</button>` : `<br><span class="tip">${tr("Waits in town:","Đợi bạn trong thị trấn:")} ${placeOfHero(k)}</span>`}` : ""}</div>`).join("")}
  ${locked.length ? `<details><summary>${tr("Find new heroes in town under Guild quests","Tìm nhân vật mới ở mục Nhiệm vụ hội trong thị trấn")} · ${locked.length}</summary>`:""}
  ${locked.map(k => `<div class="pc locked"><b>${C(k).name}</b><br><span class="chip">${CLASSES[C(k).cls].glyph} ${label(C(k).cls)}</span><br><span class="tip">${UNLOCK_HINT[k]}</span></div>`).join("")}${locked.length?"</details>":""}</div></div>`;
}
function pick() {
  const j = J(), re = j.reissued ?? [];
  app.innerHTML = `${re.length ? `<div class="card paper"><h3>${tr("The Daily Misfortune · Corrections","Vận Rủi Hằng Ngày · Đính chính")}</h3>${re.map(k => `<p>${tr(`We regret to report that the death of ${C(k).name} was premature. They are back, still upset with you, and waiting here: ${placeOfHero(k)}.`,`Tòa soạn xin đính chính: ${C(k).name} chưa chết. Họ đã trở lại, còn giận bạn, và đang đợi ở ${placeOfHero(k)}.`)}</p>`).join("")}</div>` : ""}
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
  preloadScenes("cast","town","dusk","marsh","delve");
  const j=J(), sel=ui.sel??j.node;
  const hiring=j.party.length<2;
  app.innerHTML=`<div class="town-title"><h2>Mudwick</h2><span>${hiring?tr("Recruit companions","Tuyển đồng đội"):tr("Party ready","Đội đã đủ")} · ${live().length}/3</span>
    ${j.daily?"":ledgerButton(S,tr)}</div>
    <div class="goals">${sagaBanner(S,tr,{focus:!hiring,level:lvl(j.main),after:j.daily?"":nextUp(S,tr)})}${tracker(j,tr)}${sideLog(S,tr)}</div><div class="borough">${townMap(j,sel,tr,S.petition && placeOf(S,S.petition),meeting(S)?.place ?? (saga(S).step===2?"marsh":null),sulking(S).map(spotOf))}
      <aside id="place" aria-live="polite">${townPanel(sel)}</aside>
      <div class="company">${partyPanel()}
      ${j.charge || j.sight ? `<p class="tip">${[j.sight && tr("+1 sight next floor","Tầng tới nhìn trước thêm 1 chặng"),j.charge && tr("+25 starting charge next battle","Trận tới được ra tay sớm hơn")].filter(Boolean).join(" · ")}</p>`:""}
      <details class="gazette"><summary>${tr("The Classifieds","Rao vặt")}</summary>${classifieds()}</details></div>
    </div>`;
}
const relicShelf = () => J().relics.length ? `<details class="relics"><summary>${tr("Relics","Cổ vật")} ${J().relics.length}/${MAX_RELICS} ${J().relics.map(r => relicArt(r,"36px")).join("")}</summary>${J().relics.map(r => `<div class="relic-line">${relicArt(r,"52px")}<p class="tip"><b>${t(RELICS[r].name)}</b> · ${kw(t(RELICS[r].text))}</p></div>`).join("")}</details>` : "";
function partyPanel() {
  const j = J(), slots = live(); const card = (k, m) => `<div class="pc ${m ? "main" : ""}">${face(k)}<b>${C(k).name}</b>${m ? ` <span class="tag">${tr("Leader","Đội trưởng")}</span>` : ""}<br>${chip(k)} <span class="tip">${tr("Lv","Cấp")} ${lvl(k)}</span><div class="hpbar"><i style="width:${hpOf(k) * 100}%"></i></div><div class="tip">${tr("Knack","Sở trường")}: ${C(k).knack}</div>${rank(S,k,tr)}${ahead(lvl(k),tr)}</div>`;
  return `<div class="card party"><div class="row3">${slots.map((k, i) => card(k, i === 0)).join("")}${slots.length < 3 ? `<div class="pc empty">${tr("Open slot","Ô trống")}</div>` : ""}</div>
  ${j.items.length ? `<p class="tip">${tr("Items","Vật phẩm")}: ${j.items.map(i => t(ITEMS[i])).join(", ")}</p>` : ""}${relicShelf()}${bondStrip(S,slots,tr)}</div>`;
}
function townPanel(id) {
  const n = TOWN[id], j = J(), here = j.node === id, done = j.done[id], night = isNight();
  const descriptions={
    tavern:tr("Hire two companions here for free. You can come back any time to swap them.","Tuyển hai đồng đội ở đây, không tốn gì. Muốn đổi người thì bạn cứ quay lại."),
    inn:tr("Rest until dawn to restore all HP and reopen town encounters.","Nghỉ tới sáng để hồi đầy máu và mở lại sự kiện trong thị trấn."),
    ferry:j.cands.some(c=>c.at==="ferry")?tr("A companion is waiting on the pier.","Một đồng đội đang chờ bên cầu tàu."):tr("You can change your companions here.","Bạn có thể đổi đồng đội ở đây."),
    customs:night?tr("The guards are sleepy. Sneak in to get a permit.","Lính gác đang buồn ngủ. Lẻn vào lấy giấy phép."):tr("Get a permit here to open the iron door in the marsh.","Tới đây lấy giấy phép để mở cửa sắt trong đầm lầy."),
    library:tr("Half of it sank in 1204. Ada runs the other half.","Một nửa thư viện chìm từ năm 1204. Ada trông coi nửa còn lại."),
    square:tr("Everyone passes through. Some of them have been waiting for you.","Ai cũng đi ngang qua đây. Vài người trong số họ đang đợi bạn."),
    newsroom:tr("The Daily Misfortune. Tomorrow’s disasters, on sale today.","Tòa báo Vận Rủi Hằng Ngày. Tai họa ngày mai, bán ngay hôm nay."),
    brawl:tr("Practise your formation and earn XP. Nobody is lost if you are beaten here.","Đấu tập để thử đội hình và lấy XP. Thua ở đây cũng không mất ai."),
    marsh:tr("The road out of town. New places open as the main story moves on.","Đường ra khỏi thị trấn. Nơi mới sẽ mở dần theo cốt truyện chính.")
  };
  let body=`<h2>${icon(id)} ${tr(n.name,placeNames[id][1])}</h2><p>${descriptions[id]}</p>`;
  const arc=chronicles[j.main];
  // Whoever is waiting here for the player comes first and looks like the thing to do. The day's own event steps back.
  const free=tr("takes no time","không tốn buổi"), calls=[];
  if(meeting(S)?.place===id) calls.push(["saga",token(personFor(S,meeting(S).who),"52px"),`★ ${sagaGoal(S,tr).split(" · ")[0]}`,tr("Main story","Cốt truyện chính")]);
  if(j.personal?.stage===0 && arc.place===id) calls.push(["personal",token(arc.witness,"52px"),`✦ ${tr("Talk to","Gặp")} ${C(arc.witness).name}`,tr("Your leader’s story","Chuyện của đội trưởng")]);
  if(S.petition && placeOf(S,S.petition)===id) calls.push(["petition",token(S.petition,"52px"),`◆ ${tr("Talk to","Gặp")} ${C(S.petition).name}`,tr("Guild quest","Nhiệm vụ hội"),tr("1 watch","tốn 1 buổi")]);
  for(const k of sulking(S).filter(k=>spotOf(k)===id)) calls.push(["sulk",token(k,"52px"),`♡ ${tr("Make amends with","Làm hòa với")} ${C(k).name}`,tr("Still upset about last time","Còn giận chuyện chuyến trước"),tr("1 watch at most","tốn nhiều nhất 1 buổi"),k]);
  body+=calls.map(([act,who,name,kind,cost=free,k=""],i)=>`<button class="talk caller ${i?"":"primary"}" data-act="${act}" data-k="${k}">${who}<span><b>${name}</b><small>${kind} · ${cost}</small></span></button>`).join("");
  if(n.type==="battle")body+=`<div class="opponents">${practice(S,lvl(j.main)).foes.map(f=>`<span>${token(f,"64px")}${t(FOES[f].name)}</span>`).join("")}</div>`;
  if(id==="marsh")body+=`<p class="warn">${tr("If your leader falls, the journey ends.","Nếu đội trưởng gục ngã thì hành trình kết thúc.")}</p>`;
  if(done)body+=`<span class="tag">${tr("Done today","Đã xong hôm nay")}</span>`;
  const act = n.type === "inn" ? tr("Sleep until dawn","Nghỉ đến sáng") : n.type === "gate" ? tr("Choose a destination","Chọn điểm đến") : n.type === "battle" ? tr("Practise · 1 watch","Đấu tập · tốn 1 buổi") : ["event", "scene"].includes(n.type) ? calls.length ? tr("Look around instead · 1 watch","Dạo quanh xem có gì · tốn 1 buổi") : tr("Enter · 1 watch","Vào · tốn 1 buổi") : tr("Walk there","Đi tới");
  body += `<p>${!here || ["inn", "gate", "event", "battle", "scene"].includes(n.type) ? `<button class="${calls.length?"":"primary"}" data-act="go" data-id="${id}" ${done && n.type !== "inn" ? "disabled" : ""}>${here && ["rest", "landmark"].includes(n.type) ? "" : act}</button>` : ""}</p>`;
  if(n.type==="battle") body+=cupCard(S,lvl(j.main),done,t,tr);
  if (here && ["rest", "landmark", "inn"].includes(n.type)) body += musterPanel();

  return `<div class="card">${body}</div>`;
}
function classifieds() {
  const j = J(), b = [tr("KNIGHT seeks gentle employment that does not involve dragons. Please apply at The Leaky Tankard.","HIỆP SĨ tìm việc nhẹ nhàng, không dính tới rồng. Xin liên hệ quán Cốc Rò."), tr("WANTED: anyone who has seen a goblin named Wick. He was last seen tangled in a net.","TÌM NGƯỜI: ai thấy yêu tinh tên Wick xin báo giúp. Lần cuối có người gặp, cậu ta đang mắc trong lưới."), tr("LIBRARY NOTICE: fines from 1204 must still be paid. Please come in person and use the stairs down.","THÔNG BÁO CỦA THƯ VIỆN: tiền phạt từ năm 1204 vẫn phải nộp. Xin tới nộp trực tiếp dưới tầng hầm.")];
  if (!j.done.customs) b.push(tr("TIP: the Customs House keeps a permit, and its guards are less careful at night.","MÁCH NHỎ: Hải quan có cất một tờ giấy phép, và ban đêm lính gác lơ là hơn."));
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
    (full ? `<p class="tip">${tr("Bench a companion to open a slot.","Muốn có chỗ trống, hãy cho một đồng đội ra ghế dự bị.")}</p>` : "") +
    (lvl(j.main)>CATCH_UP+1 ? `<p class="tip">${tr(`Newcomers catch up on the way: they join at most ${CATCH_UP} levels below your leader.`,`Người mới được đội trưởng kèm cặp dọc đường: vào đội là chỉ kém đội trưởng nhiều nhất ${CATCH_UP} cấp.`)}</p>` : "");
}
function goTown(id) {
  const j = J(), n = TOWN[id];
  if (n.type === "inn") { j.watch += j.watch % 2 === 1 ? 1 : 2; j.hp = {}; j.done = {}; j.node = id; ui.notice = tr("You sleep until dawn. Everyone is healed and the town's events reset.","Bạn ngủ tới bình minh. Cả đội hồi đầy máu và sự kiện trong thị trấn mở lại."); sfx("heal"); save(); return render(); }
  if (n.type === "gate") { dlgbody.innerHTML = worldMap(S,lvl(j.main),tr); dlg.showModal(); return; }
  j.prev = j.node; j.node = id;
  if (!["event", "battle", "scene"].includes(n.type) || j.done[id]) { save(); return render(); }
  if (n.type === "battle") return startSetup({ ...practice(S,lvl(j.main)), kind: "town", node: id });
  if (n.type === "scene") { save(); render(); return showBoard(taleCard(previewTale(j,sceneOf(j,id,S.told)),"townscene",tr,id)+`<p><button data-act="closedlg">${tr("Not now","Để sau")}</button></p>`); }
  openEvent(id);
}

// ---------- Events (dice, day and night) ----------
const roll = (id, i) => (hash(J().seed + ":" + id + ":" + i + ":" + Math.floor(J().watch / 2)) % 6) + 1;
function openEvent(id) {
  const ev=previewTownEvent(J(),id);
  if (!ev) return;
  const opts=ev.options.map((o,i)=>o.need ? checkOption(t(o.label),o,"opt",i,tr,o.easier?tr(" (easier at night)"," (ban đêm dễ hơn)"):"",id) : `<button class="opt" data-act="opt" data-id="${id}" data-i="${i}" ${o.allowed?"":"disabled"}>${t(o.label)}
    <small>${o.cls?tr("Class option. ","Cần đúng nghề. "):""}${tr("Sure thing.","Chắc chắn thành công.")} ${o.allowed?"":tr(`(needs a ${o.cls})`,`(cần có ${label(o.cls)} trong đội)`)}</small></button>`).join("");
  dlgbody.innerHTML=`<h2>${t(ev.title)}</h2><p>${t(ev.text)}</p>${opts}${checkRule(tr)}<p class="tip">${tr("Looking around costs nothing.","Xem trước không tốn gì.")}</p><button data-act="closedlg">${tr("Back","Quay lại")}</button>`;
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
function layMap(d,j) {
  const r=REGIONS[d.region]??REGIONS.marsh, n=d.floor, crypt=j.route==="crypt"&&!r.art&&!r.monsters, last=n>=r.floors;
  const roll=i=>hash([j.seed,j.journeys,j.wins||0,d.region,d.up,n,i].join(":")), table=r.invited ? hosts(n,i=>hash([j.seed,j.wins||0,"table",i].join(":"))) : null;
  // Carrying on after a win draws new roads. The first trip keeps the seed older saves were drawn from.
  enter(d,genMap(r.art||j.wins ? hash(j.seed+":"+d.region+(j.wins?":"+j.wins:"")) : j.seed,n,{
    pool:d.up ? mixed(poolOf(r,n,j.route),roll) : poolOf(r,n,j.route), wild:!!(d.up||r.invited), rows:r.floors===1?5:6, long:r.floors>2, gentle:!r.monsters&&n===1,
    captive:n===1 && !r.monsters && !S.unlocked.includes("wick"),
    boss:table ? table[0] : last ? r.guardian ?? (crypt?"inspector":"troll") : null,
    guards:table ? [...table.slice(1),...(last?[]:poolOf(r,n).slice(0,n))] : r.guards ?? (crypt?["clerk","slinger"]:["netter"])
  }));
  delete d.F;
}
function newFloor(n) {
  const j=J(), d=j.delve; d.floor=n; d.sight=j.sight??0; j.sight=0;
  layMap(d,j); updateSight(); progress(S,"find");
}
// Journeys saved in the old tile maze go on from the same floor. A guardian already met is still the next thing.
function oldMaze() {
  const j=J();
  for(const d of [j?.delve,j?.retreat]) if(d && !d.map) {
    const boss=d.F?.monsters?.find(m=>m.id==="boss"), beaten=boss && !boss.alive, facing=d===j.delve && j.encounter?.pack?.includes("boss");
    d.seen=[]; layMap(d,j);
    if(beaten||facing) Object.assign(d,{at:"end",open:!beaten,trail:["0-0","end"]});
    look(d,3);
  }
}
function updateSight() { const j=J(); look(j.delve,(j.personal?.choice===1?1:0)+(j.delve.sight||0)+Math.max(1,sightRadius(isNight(),live().some(k=>C(k).nightSight))-(edict(j.daily)==="fog"?1:0))); }
function enterDelve(id="marsh",tier=0) {
  const j=J(); if(!Object.hasOwn(REGIONS,id) || j.loc!=="town" || j.over || j.encounter) return;
  if(!regionOpen(S,id)) return;
  dlg.close(); ui.notice=""; ui.stop=null; j.loc="delve";
  if(j.retreat && (j.retreat.region??"marsh")===id) { j.delve=j.retreat; j.dare=j.delve.dare?{at:id,tier:j.delve.dare}:null; delete j.retreat; updateSight(); progress(S,"find"); ui.screen="delve"; save(); return render(); }
  delete j.retreat; j.route=id==="marsh" ? undefined : id; startExpedition(S); errandExpedition(S);
  const dare=dareAt(S,id,tier), up=dare ? dareUp(S,id,tier,lvl(j.main)) : evenLevels(S,lvl(j.main),REGIONS[id]); j.up=up; j.dare=dare?{at:id,tier}:null;
  j.delve={region:id,floor:1,...(up?{up}:{}),...(dare?{dare:tier}:{}),fallen:[],restored:{},log:[],guest:null}; newFloor(1);
  dlogPush(tr("Pick a path. You cannot turn back, but a rest stop lets you leave.","Chọn một lối đi. Không quay đầu được, nhưng tới trạm nghỉ thì có thể rút lui.")); ui.screen="delve"; save(); render();
}
const foeLevel=()=>J().delve.floor+region().foeLevel+(J().delve.up??0);
const canRetreat=()=>["start","rest"].includes(nodeOf(J().delve).kind);
function delveScreen() {
  const j=J(), d=j.delve, here=nodeOf(d), open=nexts(d);
  preloadFoes([...new Set(d.map.nodes.flatMap(n=>n.foes??[]))]);
  const destination=d.floor===2&&j.route==="crypt"?tr("Guild vault","Hầm bạc"):tr(...region().name), last=d.floor>=lastFloor(j);
  const fallen=d.fallen.filter(f=>!f.gone), pickd=open.find(n=>n.id===ui.stop) ?? (ui.stop ? nodeOf(d,ui.stop) : null);
  const go=pickd && open.includes(pickd), resumeHere=d.open || here.kind==="end";
  const bar=pickd ? `<div class="stop-info"><b>${stopName(d,pickd,tr)}</b>${stopText(d,pickd,tr,foeLevel())}</div>${go?`<button class="primary" data-act="walk">${tr("Go","Đi tới")}</button>`:""}`
    : resumeHere ? `<div class="stop-info"><b>${stopName(d,here,tr)}</b>${d.open?stopText(d,here,tr,foeLevel()):`<small>${tr("The way is clear.","Đường đã thông.")}</small>`}</div><button class="primary" data-act="visit">${d.open?tr("Continue","Tiếp tục"):tr("Move on","Đi tiếp")}</button>`
    : `<div class="stop-info"><b>${tr("Choose the next stop","Chọn chặng tiếp theo")}</b><small id="echo">${kw(d.log.at(-1)??"")}</small>${markLine(d,tr)}</div>`;
  const from=ui.walkedFrom; ui.walkedFrom=null;
  // Out here only the stories that move forward out here are shown. Errands for town can wait for town.
  const stories=(saga(S).step>=2 && sagaChapter(S)?.region===regionOf(j) ? sagaBanner(S,tr) : "")+([1,2,3].includes(j.personal?.stage) ? tracker(j,tr) : "");
  app.innerHTML=`<section class="expedition">
    <div class="exp-head"><h2>${destination} <small>${tr("floor","tầng")} ${d.floor}/${lastFloor(j)}${d.dare?` · ✦ ${tr(...DARES[d.dare-1].name)}`:""}</small></h2>
      <span>${icon(isNight()?"moon":"sun")} ${isNight()?tr("Night","Ban đêm"):tr("Day","Ban ngày")} · ${tr(`sight ${d.rad}`,`nhìn trước ${d.rad} chặng`)}</span></div>
    ${partyStrip()}${stories?`<div class="twolines">${stories}</div>`:""}<div class="maplay"><section>
      <div class="bearing"><b>${last||nodeOf(d,"end").foes?tr("Beat the guardian at the end of the road","Hạ trùm ở cuối đường"):tr("Find a way to the stairs","Tìm đường tới cầu thang")}</b><span>★ ${score(j)}</span></div>
      <div class="map-window ${j.route==="crypt"&&d.floor===2?"vaulted":""}" style="--scene:url(${new URL(region().art??sceneArt[regionOf(j)],document.baseURI).href})">${pathMap(j,tr,face,pickd?.id)}</div>
      <div class="stop-bar" role="status">${bar}</div>
    </section>
    <aside><div class="leader-hud">${face(j.main)}<div><b>${C(j.main).name} · ${Math.round(hpOf(j.main)*100)}% ${tr("HP","máu")}</b>
      <small>${tr("Keep your leader alive","Bảo vệ đội trưởng")}</small></div></div>
      ${canRetreat()?`<button class="return-gate" data-act="retreat">${tr("Retreat · 1 watch","Rút lui · tốn 1 buổi")}</button>`:""}
      ${partyPanel()}
      ${fallen.length?`<p class="warn">${tr("Fallen","Đã gục")} · ${fallen.map(f=>C(f.key).name).join(", ")}</p>`:""}
      <details class="card atlas-key" open><summary>${tr("Map key","Ký hiệu trên bản đồ")}</summary>${mapKey(tr)}</details>
      <details class="card"><summary>${tr("Travel log","Nhật ký")}</summary><div id="dlog">${d.log.slice(-10).reverse().map(l=>`<p>${kw(l)}</p>`).join("")}</div></details>
    </aside></div></section>`;
  if(from && !reduced) animateWalk(from,$(".pathmap"));
}
// The bar at the bottom of the map may cover the stops to choose from. Scroll just enough to show them all, or the chosen one.
// Runs after the page has gone back to the top, or a fight would always bring the player back to the start of the map.
function showStops(changed) {
  const d=J().delve, now=d.floor+d.at;
  if(changed || ui.shownStop!==now) { ui.shownStop=now; $(".stop.here")?.scrollIntoView({block:"center"}); }
  const bar=$(".stop-bar"), picked=$(".pathmap .stop.chosen"), ways=picked ? [picked] : [...document.querySelectorAll(".pathmap .stop.open")];
  if(!bar || !ways.length) return;
  const hidden=Math.max(...ways.map(x=>x.getBoundingClientRect().bottom))+16-bar.getBoundingClientRect().top;
  if(hidden>0) window.scrollBy(0,hidden);
}
// Who is hurt decides the next step, so it stays in sight above the map on a phone. Wider screens have the full panel beside it.
function partyStrip() {
  const j=J();
  return `<div class="party-strip">${live().map(k=>{ const hp=Math.round(hpOf(k)*100); return `<div class="${hp<40?"low":""}">${face(k)}<span><b>${k===j.main?"★ ":""}${hp}%</b><i class="hpbar"><i style="width:${hp}%"></i></i></span></div>`; }).join("")}${j.relics.length?`<div class="strip-relics" aria-label="${tr("Relics","Cổ vật")}">${j.relics.map(r=>relicArt(r,"24px")).join("")}</div>`:""}</div>`;
}
function dlogPush(m) { J().delve.log.push(m); }
function chooseStop(id) {
  const d=J().delve;
  if(id===d.at) { ui.stop=null; return d.open || nodeOf(d).kind==="end" ? arrive() : render(); }
  if(ui.stop===id && nexts(d).some(n=>n.id===id)) return walkTo(id);
  ui.stop=id; render(); $(`.stop[data-id="${id}"]`)?.focus({preventScroll:true});
}
function walkTo(id) {
  if(ui.screen!=="delve" || dlg.open) return;
  const j=J(), d=j.delve, from=d.at; if(!step(d,id)) return;
  ui.stop=null; ui.walkedFrom=from; sfx("step"); j.steps=(j.steps||0)+1; updateSight();
  const found=progress(S,"find");
  if(found) dlogPush(tr("Your leader found a clue.","Đội trưởng đã tìm thấy manh mối."));
  save(); render();
  if(found) return openNovel();
  if(reduced) return arrive();
  const at=d.at; setTimeout(()=>{ if(J()?.delve===d && d.at===at && d.open && !dlg.open && ui.screen==="delve") arrive(); },520);
}
// Settles the stop the party stands on. Safe to call again after a reload: nothing is spent until a choice is made.
function arrive() {
  const j=J(), d=j.delve, n=nodeOf(d);
  if(n.kind==="end") return atEnd(n);
  if(!d.open) return render();
  if(n.kind==="chest" && n.foes) dlogPush(tr("The chest is not a chest!","Cái rương không phải là rương!"));
  if(n.kind==="event" && n.foes) dlogPush(tr("It was a trap!","Hóa ra là bẫy!"));
  if(n.foes) return startStopBattle(n);
  if(n.kind==="event") return showBoard(taleCard(previewTale(j,taleOf(j,S.told)),"tale",tr));
  if(n.kind==="rest") return openRest();
  if(n.kind==="chest") return openLoot("chest",2);
  if(n.kind==="vault") return openVault();
  if(n.kind==="trader") return openTrader();
  if(n.kind==="captive") return S.unlocked.includes("wick") ? closeStop() : openCaptive();
}
function closeStop() { J().delve.open=false; save(); render(); }
function atEnd(n) {
  const j=J(), d=j.delve;
  if(n.foes && d.open) return startStopBattle(n);
  if(!n.foes) {
    d.open=false;
    if(regionOf(j)==="marsh") { j.fork=true; save(); return resume(); }
    heal(.15); newFloor(d.floor+1); sfx("page"); dlogPush(tr(`Floor ${d.floor} is deeper and better organised. Everyone heals 15% HP.`,`Tầng ${d.floor} sâu hơn và ngăn nắp hơn. Cả đội hồi 15% máu.`));
    save(); return render();
  }
  if(d.floor<lastFloor(j)) {
    heal(.3); newFloor(d.floor+1); sfx("page"); dlogPush(tr("The next course is served in the next room. Everyone heals 30% HP.","Món tiếp theo được dọn ở phòng tiếp theo. Cả đội hồi 30% máu."));
    save(); ui.screen="delve"; return render();
  }
  if(j.personal?.stage===2) { save(); render(); return openNovel(); }
  progress(S,"cross");
  leaveDelve(); finishJourney(true, REGIONS[j.route] ? tr(...REGIONS[j.route].won) :
    j.route==="crypt" ? tr("The Guild vault opens. The Inspector has filed her own resignation.","Hầm bạc mở ra. Thanh tra đã tự nộp đơn từ chức.") : tr(...REGIONS.marsh.won));
}
// Relics lying about. The reward screen does the choosing, as after a fight.
function openLoot(kind,count) {
  const j=J(), d=j.delve, pool=Object.keys(RELICS).filter(k=>!j.relics.includes(k)), options=[];
  while(pool.length && options.length<count) options.push(pool.splice(hash(`${j.seed}:${kind}:${d.floor}:${d.at}:${options.length}`)%pool.length,1)[0]);
  const quest=deed("chest"); if(quest) dlogPush(quest);
  sfx("chest"); d.open=false; j.reward={loot:kind,xp:0,options}; save(); resume();
}
const opener=()=>live().map(C).find(c=>c.opensGate)?.name ?? (J().items.includes("permit") ? tr("The damp permit","Tờ giấy phép ẩm") : null);
function openVault() {
  const who=opener();
  showBoard(`<h2>${tr("The iron door","Cánh cửa sắt")}</h2><p>${tr("Behind the bars, three relics on velvet cushions. The lock clears its throat and asks for papers.","Sau song sắt là ba món cổ vật nằm trên đệm nhung. Ổ khóa hắng giọng đòi xem giấy tờ.")}</p>
    ${who?`<button class="opt" data-act="vault">${who} ${tr("opens it","mở được cửa")}<small>${tr("Sure thing.","Chắc chắn thành công.")}</small></button>`
      :checkOption(tr("Force the door","Phá cửa"),{skill:"force",need:6,allowed:true,testers:testers(J(),"force",6)},"vault",0,tr,tr(" · if it fails, the one who tried gets hurt"," · thất bại thì người thử bị thương"))}
    <button class="opt" data-act="skipstop">${tr("Leave it","Bỏ qua")}<small>${tr("Walk on without losing anything.","Đi tiếp mà không mất gì.")}</small></button>`);
}
// A stall without money: it takes a relic of yours, or a fifth of everyone's health.
const TOLL=.2;
function stock() {
  const j=J(), d=j.delve, pool=Object.keys(RELICS).filter(k=>!j.relics.includes(k)), out=[];
  while(pool.length && out.length<2) out.push(pool.splice(hash(`${j.seed}:trader:${d.floor}:${d.at}:${out.length}`)%pool.length,1)[0]);
  return out;
}
function openTrader() {
  const j=J(), [a,b]=stock(), full=j.relics.length>=MAX_RELICS, about=k=>`<div class="relic-line">${relicArt(k,"72px")}<span><b>${t(RELICS[k].name)}</b><br><small>${kw(t(RELICS[k].text))}</small></span></div>`;
  showBoard(`<h2>${tr("The swap stall","Sạp đổi đồ")}</h2><p>${tr("“No coins, please. Coins have feelings.” The badger behind the stall takes relics, or a little of your health.","“Miễn trả tiền xu nhé. Tiền xu cũng biết buồn.” Con lửng sau sạp chỉ nhận cổ vật, hoặc một ít sức khỏe của bạn.")}</p>
    ${a?`<div class="card">${about(a)}<p class="tip">${j.relics.length?tr("Give one of yours for it:","Đưa một món của bạn để đổi:"):tr("You have no relic to give.","Bạn chưa có cổ vật để đổi.")}</p>${j.relics.map(k=>`<button class="opt relic-pick" data-act="swapstall" data-k="${k}">${relicArt(k,"48px")}<span><b>${t(RELICS[k].name)}</b><small>${kw(t(RELICS[k].text))}</small></span></button>`).join("")}</div>`:""}
    ${b?`<div class="card">${about(b)}<button class="opt" data-act="paystall" ${full?"disabled":""}>♥ ${tr("Pay with 20% of everyone’s HP","Trả bằng 20% máu của cả đội")}<small>${full?tr("Your relic shelf is full.","Túi cổ vật đã đầy."):tr("Nobody drops below 15%.","Không ai tụt xuống dưới 15%.")}</small></button></div>`:""}
    <button class="opt" data-act="skipstop">${tr("Just looking","Chỉ xem thôi")}<small>${tr("Walk on without losing anything.","Đi tiếp mà không mất gì.")}</small></button>`);
}
const REST=.5, WAKE=.2;
const drill=()=>battleXp(2,foeLevel());
const named=(pair,who)=>tr(...pair).replaceAll("{who}",C(who).name);
// What the player gets for it, in plain numbers.
function fireGain({trade,who}) {
  const pct=x=>Math.round(x*100), name=C(who).name, all=tr(`Everyone heals ${pct(LIGHT)}%.`,`Cả đội hồi ${pct(LIGHT)}% máu.`);
  return ({
    Brandisher:tr(`The others heal ${pct(GUARD)}%. ${name} heals nothing.`,`Những người khác hồi ${pct(GUARD)}% máu. ${name} không hồi.`),
    Flailer:tr(`Only ${name} gains ${HARD*drill()} XP, and nobody heals.`,`Chỉ ${name} nhận ${HARD*drill()} XP, không ai được hồi máu.`),
    Poker:tr(`You see every stop on this floor. Everyone heals ${pct(NIBBLE)}%.`,`Bạn thấy hết mọi chặng của tầng này. Cả đội hồi ${pct(NIBBLE)}% máu.`),
    Muddler:all+" "+tr("Your party moves sooner in the next fight.","Trận tới phe mình được ra tay sớm hơn."),
    Plinker:all+" "+tr(`You see ${FAR} stops farther on this floor.`,`Nhìn trước thêm ${FAR} chặng ở tầng này.`),
    Skulker:all+" "+tr("No time passes.","Không tốn buổi nào."),
    Galloper:all+" "+tr("All of you grow closer.","Cả đội thân nhau hơn.")
  })[trade];
}
function openRest() {
  const d=J().delve, fall=d.fallen.filter(f=>!f.gone && !d.restored[f.key] && !f.noRestore);
  const mix=hash(`${J().seed}:fire:${d.floor}:${d.at}`), ideas=fireIdeas(J()), talker=ideas[mix%(ideas.length||1)];
  showBoard(`<section class="fireside"><h2>${tr("Rest stop","Trạm nghỉ")}</h2><div class="hearth" aria-hidden="true">${live().map((k,i)=>`<span class="seat s${i} ${talker?.who===k?"talks":""}">${token(k)}</span>`).join("")}<i class="flame"></i></div>
    ${talker?`<blockquote><b>${C(talker.who).name}</b> “${tr(...CAMPFIRE[talker.trade].say)}”</blockquote>`:""}<p>${tr(...FIRESIDES[(mix>>>4)%FIRESIDES.length])}</p>
    <button class="opt" data-act="rest" data-k="sleep">♥　${tr("Sleep by the fire","Ngủ bên đống lửa")}<small>${tr("Everyone heals 50%.","Cả đội hồi 50% máu.")}</small></button>
    <button class="opt" data-act="rest" data-k="train">▲　${tr("Train","Tập luyện")}<small>${tr(`Everyone gains ${drill()} XP, but nobody heals.`,`Cả đội nhận ${drill()} XP nhưng không được hồi máu.`)}</small></button>
    ${ideas.map(x=>`<button class="opt fire-idea" data-act="rest" data-k="${x.trade}">${token(x.who,"44px")}<span>${named(CAMPFIRE[x.trade].name,x.who)}<small>${fireGain(x)}</small></span></button>`).join("")}
    ${fall.map(f=>`<button class="opt" data-act="restore" data-k="${f.key}">☀　${tr("Bring back","Gọi dậy")} ${C(f.key).name}<small>${tr("They return at half HP and the others heal 20%. If they fall again on this expedition, they are gone for the rest of the journey.","Người này đứng dậy với nửa máu, những người khác hồi 20%. Nếu gục lần nữa trong chuyến này, họ sẽ rời hẳn hành trình.")}</small></button>`).join("")}
    <p class="tip">${ideas.some(x=>x.trade==="Skulker")?tr("Except for the shortcut, half a day passes: day turns to night and night to day.","Trừ khi đi đường tắt, nghỉ xong là hết một buổi: ngày chuyển sang đêm, đêm chuyển sang ngày."):tr("Whatever you choose, half a day passes: day turns to night and night to day.","Bạn chọn gì thì cũng hết một buổi: ngày chuyển sang đêm, đêm chuyển sang ngày.")}</p></section>`);
}
function endRest(line,time=true) { const j=J(); if(time) j.watch++; j.delve.open=false; dlogPush(line); updateSight(); dlg.close(); save(); render(); }
function openCaptive() {
  dlgbody.innerHTML = `<h2>${tr("A captive","Có người mắc lưới")}</h2><p>${tr("A frog net, a muffled voice and a polite note: “Please do not leave me.” A goblin named Wick is tangled inside. Two frogs guard the knot.","Một tấm lưới ếch, một giọng nói nghẹt và mẩu giấy lịch sự: “Xin đừng bỏ tôi lại.” Yêu tinh Wick mắc kẹt bên trong. Hai con ếch đứng gác bên cạnh.")}</p>
  ${checkOption(tr("Slip the net loose quietly","Lặng lẽ gỡ lưới"),{skill:"nimble",need:6,allowed:true,testers:testers(J(),"nimble",6)},"rescue",0,tr,tr(" · if it fails, the captors wake"," · thất bại thì bọn ếch tỉnh dậy"))}
  <button class="opt" data-act="rescue" data-how="fight">${tr("Fight the captors","Đánh bọn canh giữ")}<small>${tr("This is a real battle, and your leader can die.","Đây là trận đánh thật, đội trưởng có thể gục ngã.")}</small></button>`; dlg.showModal();
}
function freeWick() {
  const j = J(), d = j.delve; d.freed = true; j.rescued=true; if (!S.unlocked.includes("wick")) S.unlocked.push("wick");
  sfx("level"); dlogPush(tr("Wick is free and unlocked! He joins you for the rest of this expedition.","Wick được tự do và đã mở khóa! Cậu đi cùng bạn hết chuyến này.")); d.guest = "wick"; fillGuest();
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
function startStopBattle(n) {
  const elite=n.kind==="elite", ambush=n.kind==="event"||n.kind==="chest";
  startSetup({ foes:[...n.foes], lvl:foeLevel()+(elite?1:0), kind:"delve", elite, ...(elite&&n.trait?{trait:n.trait}:{}), ...(n.kind==="fight"?{spoils:spoilKey(n)}:{}), ...(elite?{foeHp:n.trait?1.05:1.15}:{}), headStart:n.nap?{0:30,1:0}:ambush?{0:0,1:30}:{0:0,1:0},
    start:n.nap ? "Sneak attack: your party starts with a head start." : ambush ? "Ambush! The enemy starts with a head start." : "A normal start." });
}
function curSetup(party = ui.battle.party) { const b = ui.battle; const s = buildSetup(party, b.foes, { lvl: b.lvl, relics: J().relics, trait: b.trait, foeHp: (J().daily ? 1.2 : 1) * (J().route==="crypt" && b.kind==="delve" ? 1.3 : 1) * (b.foeHp ?? 1) });
  for (const u of s.units) if (u.side) u.name = t(u.name);
  return s; }
function stageUnitsForSetup(s, sel) { return s.units; }
const miniFoe=u=>`<span class="foechip">${token(u.key,"30px")}${u.name}</span>`;
// How this line-up does against these foes, and whether the last change helped.
function rehearsal(b) {
  const key=JSON.stringify([b.party.map(p=>[p.key,p.col,p.row,p.styleIndex,p.level,p.hpPct]),b.foes,b.node??J().delve?.at,J().watch]), fight=JSON.stringify([b.foes,b.node??J().delve?.at,J().watch]);
  if(ui.tried?.key!==key) { const now=rehearse(curSetup,battleOpts(b)); ui.tried={key,fight,now,step:shift(now,ui.tried?.fight===fight?ui.tried.now:null)}; }
  const {now,step}=ui.tried, m=mood(now), fatal=b.lethal && now.falls;
  return `<div class="rehearsal m${m}" role="status"><b>${[tr("Looks safe","Khá an toàn"),tr("Looks good","Có lợi thế"),tr("Could go either way","Năm ăn năm thua"),tr("Dangerous","Rất nguy hiểm")][m]}${step?` <em class="${step>0?"up":"down"}">${step>0?"▲":"▼"}<span class="full"> ${step>0?tr("better","tốt hơn"):tr("worse","kém hơn")}</span></em>`:""}</b>
    <i style="--win:${now.wins/now.runs*100}%"></i><small>${tr(`Wins ${now.wins} of ${now.runs} rehearsals`,`Diễn tập ${now.runs} lần, thắng ${now.wins}`)}${fatal?` · <span class="full">${tr(`leader falls in ${now.falls}`,`đội trưởng gục ${now.falls} lần`)}</span><span class="brief">${tr(`★ falls ${now.falls}`,`★ gục ${now.falls}`)}</span>`:""}</small></div>`;
}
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
    <p class="aim">🎯 ${aim ? `${tr("Will hit","Sẽ đánh")} <b>${aim.name}</b> (${t(aim.why)})` : tr("No foe is in reach yet, so they will walk up first","Chưa với tới ai nên sẽ tiến lên trước")}</p>
    ${threatLine(danger[u.id], tr)}
    <details><summary data-act="peek" data-id="${u.id}">${tr("Moves","Xem chiêu thức")}</summary>
    <p class="tip">${kw(t(st.note))} ${tr("Picks targets by","Chọn mục tiêu theo")}: ${st.prio.map(k=>tr(k,WORDS[k]??k)).join(" → ")}.</p>
    <p class="tip"><b>${c.attack.name}</b>: ${tr(describeShape(c.attack),reachVI(c.attack))}.</p>
    <p class="tip"><b>${c.skill.name}</b> (${kw("[[Cooldown]]")} ${c.skill.cd}): ${kw(tr(c.skill.text[st.variant],c.skill.vi[st.variant==="a"?0:1]))}</p>
    <p class="tip"><b>${c.ult.name}</b> (${kw("[[Ultimate]]")}, ${kw("[[Gauge]]")} ${Math.round(u.gauge)}/100): ${kw(tr(c.ult.text,c.ult.vi))}</p>
    ${u.branch?`<p class="tip">♛ ${tr(...u.branch.text)}</p>`:""}<button class="small tryult" data-act="tryult" data-k="${p.key}">▷ ${tr("Preview ultimate","Xem tuyệt chiêu")}</button></details></div>`; }).join("");
  // On a phone the full cards start below the fold, so the one choice that matters for each fighter also sits right under the field.
  const quick = s.units.filter(u => u.side === 0).map((u, i) => { const p = b.party[i], st = C(p.key).styles[p.styleIndex], aim = tg[u.id];
    return `<button class="${b.sel===u.id?"selc":""}" data-act="swapstyle" data-k="${p.key}" aria-label="${C(p.key).name}: ${st.name}. ${tr("Change style","Đổi lối đánh")}">${token(p.key,"34px",p.branch)}<b>⇄ ${st.name}</b><small>${aim ? `🎯 ${aim.name}` : tr("walks up first","tiến lên trước")}</small></button>`; }).join("");
  const told = !sel && b.party.find(p => p.key === ui.told), hint = told && C(told.key).styles[told.styleIndex];
  const foes = s.units.filter(u => u.side === 1).map(miniFoe).join(""), habits = habitLine(S,b.party,tr), tricks = foeSkills(s.units,tr,kw,token);
  const head = b.cup >= 0 ? `🏆 ${teamName(b.cup,tr)}` : b.kind === "town" ? t(FORMATIONS[TOWN[b.node].battle].name) : b.foes.some(f=>FOES[f].boss) ? tr("Boss fight","Đấu trùm") : tr(...region().name);
  const start = b.kind === "delve" && b.start && b.start !== "A normal start." ? t(b.start) : "";
  app.innerHTML = `<section class="muster"><h2>${head} <small class="dim">${b.cup>=0 ? tr(`Match ${b.cup+1} of 10`,`Trận ${b.cup+1}/10`) : `${tr("Foes level","Địch cấp")} ${b.lvl}`}</small></h2>
  <div class="foes">${foes}</div>
  ${TRAITS[b.trait]?`<p class="heads trait"><b class="trait-name">${TRAITS[b.trait].mark} ${tr(...TRAITS[b.trait].name)}</b> ${kw(tr(...TRAITS[b.trait].text))}</p>`:""}
  ${[start, b.cup>=0 && houseRule(b.cup,tr), isNight() && tr("Night: skills hit 30% less often.","Ban đêm: kỹ năng dễ trượt hơn 30%."), j.daily && edictText(j.daily)].filter(Boolean).map(x=>`<p class="heads">${x}</p>`).join("")}
  <div class="setup-field">${advice?`<p class="heads hot">⚠ ${advice}</p>`:""}${stageHtml(s.units, { tiles: tilesSvg(new Set(), drop, rng2) + aimsSvg(s.units, aims) })}
  <p class="howto-line ${sel||hint?"now":""}">${sel ? tr(`Tap a gold tile to move ${sel.name}, or a friend to swap. Blue tiles are within reach.`,`Chạm ô vàng để dời ${sel.name}, hoặc chạm đồng đội để đổi chỗ. Ô xanh là tầm đánh.`) : hint ? `<b>${C(told.key).name} · ${hint.name}:</b> ${kw(t(hint.note))}` : tr("Tap a hero to move them.","Chạm nhân vật để dời chỗ.")+` <span class="aim-tip">${tr("Red lines show who each foe is after.","Đường đỏ cho biết địch đang nhắm vào ai.")}</span> <span class="quick-tip">${tr("⇄ changes how they fight.","Nút ⇄ đổi lối đánh.")}</span>`}</p></div>
  <div class="quick-styles" role="group" aria-label="${tr("Fighting styles","Lối đánh")}">${quick}</div>
  ${bossCard(s.units,tr,kw)}${tricks?`<details class="foeplan" ${ui.peek?.has("foes")?"open":""}><summary data-act="peek" data-id="foes">${tr("What the foes can do","Địch có chiêu gì?")}</summary>${tricks}<p class="tip">${tr("The violet bar under a foe fills up as its skill gets ready, then shows a “!”. A Silenced foe cannot use it.","Khi vạch tím dưới chân địch đầy và hiện dấu “!”, nó sắp tung chiêu. Địch đang bị Câm lặng thì không tung chiêu được.")}</p></details>`:""}${habits?`<p class="heads habits">${habits}</p>`:""}<div class="cards">${cards}</div>
  <div class="fightbar">${rehearsal(b)}${b.kind === "town" ? `<button data-act="cancelsetup">${tr("Back","Quay lại")}</button>` : `<small>${tr("If your leader falls, the journey ends.","Nếu đội trưởng gục ngã thì hành trình kết thúc.")}</small>`}<button class="primary" data-act="fight">${tr("Fight!","Khai chiến!")}</button></div></section>`;
  for (const id of ui.peek ?? []) { const d = document.querySelector(`.fighter[data-id="${id}"] details`); if (d) d.open = true; }
  fitStage($("#stagebox"));
}
function setupClick(e) {
  const b = ui.battle, el = e.target.closest("[data-act]"); if (!el) return false; const a = el.dataset.act;
  if (a === "peek") { const open = ui.peek ??= new Set(), id = el.dataset.id; open.has(id) ? open.delete(id) : open.add(id); return true; }
  if (a === "unit") ui.told = null;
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
    <label class="tip">${tr("Pick up the pace in long or decided battles","Tăng nhịp khi trận kéo dài hoặc sắp xong")} <input type="checkbox" id="mopopt${suffix}" ${set.mopup===false?"":"checked"}></label>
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
const reachVI=a=>{const {min,max}=attackRange(a); return ({touch:"đánh kẻ kề bên",pole:`đâm thẳng ${min}–${max} ô, trúng kẻ đứng đầu tiên`,line:`bắn dọc hàng ${min}–${max} ô, trúng kẻ đứng đầu tiên`,arc:`ném vòng qua đầu mọi người vào ô cách ${min}–${max} ô`,burst:`nổ lan theo hình dấu cộng, cách ${min}–${max} ô`,sweep:"quét cả cột trước mặt"})[a.shape];};
// Everything besides the two teams that decides a fight. The rehearsal uses the same.
function battleOpts(b) {
  const opts = { seed: hash(J().seed + ":" + (b.node ?? J().delve.floor + J().delve.at) + ":" + J().watch), night: isNight() || !!b.dark, lethal: b.lethal, headStart: b.headStart, relics: J().relics, stand: standOf(S), habits: habitsIn(S,b.party.map(p=>p.key)) };
  if(edict(J().daily)==="rush") opts.headStart={0:b.headStart?.[0]||0,1:20+(b.headStart?.[1]||0)};
  if (J().charge) opts.headStart={0:(opts.headStart?.[0]||0)+J().charge,1:opts.headStart?.[1]||0};
  if (helps(S,"winding")) opts.headStart={0:(opts.headStart?.[0]||0)+10,1:opts.headStart?.[1]||0};
  opts.storyGauge=J().personal?.choice===0;
  opts.prep=edict(J().daily)==="festival";
  return opts;
}
function battleScreen() {
  const b = ui.battle, s = curSetup(), set = S.settings;
  app.innerHTML = `<h2>${tr("Battle","Trận đấu")}</h2>${stageHtml(s.units, { tiles: tilesSvg() })}
  ${J().relics.length?`<div class="relicbar" aria-label="${tr("Relics","Cổ vật")}">${J().relics.map(r=>`<span data-relic="${r}" title="${t(RELICS[r].name)}">${relicArt(r,"44px")}<small>${t(RELICS[r].name)}</small></span>`).join("")}</div>`:""}
  <div class="statusbar"><span class="tag">${tr("Speed","Tốc độ")}</span><button class="small" data-act="spd" aria-pressed="${set.speed!==2}" data-v="1">1×</button><button class="small" data-act="spd" aria-pressed="${set.speed===2}" data-v="2">2×</button><button class="small" data-act="pause">⏸ ${tr("Pause","Tạm dừng")}</button><button class="small" data-act="stopb">${tr("Skip battle","Xem kết quả luôn")}</button>
  <span class="tip" id="tick"></span></div><details class="viewing"><summary>⚙ ${tr("Viewing options","Cách xem trận")}</summary><div class="statusbar">${presentationSettings(set)}</div></details>
  <div id="status-list"></div><div class="log card" id="log" aria-live="polite"></div><div id="after"></div>`;
  fitStage($("#stagebox")); if(innerHeight<500) $("#stagebox").scrollIntoView({block:"nearest"});
  const opts = battleOpts(b);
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
    fr.log.forEach(l => { const p = document.createElement("p"); p.innerHTML = logHtml(l); log.appendChild(p); log.scrollTop = log.scrollHeight; }); const t = $("#tick"); if (t) t.textContent = tr(`tick ${fr.tick}`,`Thời gian: ${fr.tick}`); } })
    // The result is already decided, so a fault in the drawing must never leave the player stuck.
    .catch(e => console.error(e)).then(() => { if (!replay.cancel) finishBattle(res); });
}
function finishBattle(res) {
  const b = ui.battle, j = J(), party = res.units.filter(u => u.side === 0); let html = "", mainDied = false;
  // A lost fight is replayed with one thing changed at a time, so the report can name what would have helped.
  const taught = res.result==="victory" ? "" : lessonLine(lesson(curSetup,b.party,battleOpts(b)), { name:k=>C(k).name, style:(k,i)=>C(k).styles[i].name }, tr);
  const why = recap(curSetup(), res, { taught, foeLevel: b.cup >= 0 ? CUP[b.cup].level : b.lvl, partyLevel: lvl(j.main), night: isNight() || !!b.dark }, tr);
  delete j.encounter; delete j.charge;
  b.party.forEach((p, i) => { const u = party[i]; j.hp[p.key] = u.alive ? Math.max(0.05, u.hp / u.maxHp) : 0.3; if (!u.alive) { if (b.kind === "delve") { if (u.isMain) mainDied = true; else { const d = j.delve; const noRestore = !!d.restored[p.key]; d.fallen.push({ key: p.key, noRestore }); j.party = j.party.filter(k => k !== p.key); j.bench = j.bench.filter(k => k !== p.key); if (noRestore) { d.fallen[d.fallen.length - 1].gone = true; j.deceased.push(p.key); html += `<p>${C(p.key).name} ${tr("falls again and is lost for the rest of this journey.","gục lần nữa và rời hẳn hành trình này.")}</p>`; } else html += `<p>${kw("[[Fallen]]")}: ${C(p.key).name} ${tr("is out of the fight.","không đánh tiếp được trận này.")}</p>`; } } } });
  if (mainDied) { sfx("lose"); return finishJourney(false, tr(`${C(j.main).name} fell in the ${region().name[0]} fighting `,`${C(j.main).name} gục ngã tại ${region().name[1]} khi đấu với `)+guardianName(b,t)+".",why); }
  if (res.result==="victory" ? !replay?.speed : true) sfx(res.result==="victory"?"win":"lose");
  if (res.result === "victory") { const xp = b.xp ?? Math.round(battleXp(b.foes.length, b.lvl) * (b.elite || b.spoils==="lesson" ? 1.5 : 1)), gain = Object.fromEntries(live().map(k => [k, b.kind === "town" && !(b.cup >= 0) ? arenaXp(j.xp[k], xp, arenaLevel(S)) : xp])); if(live().some(k=>levelAt((j.xp[k]??0)+gain[k])>lvl(k))) setTimeout(()=>sfx("level"),1500);
    live().forEach(k => (j.xp[k] = (j.xp[k] ?? 0) + gain[k]));
    const closer=shareWin(S,live()), fresh=recordBeasts(S,b.foes);
    if (b.kind === "town") j.done[b.node] = true; else { j.delve.open = false; if (b.captors) freeWick(); if (b.elite) heal(.2); if (b.spoils==="feast") heal(.25); if (b.spoils==="spark") j.charge=Math.max(j.charge??0,25); }
    if (b.kind === "delve") {
      j.kills=(j.kills||0)+b.foes.length;
      const quest=deed("kill"); if(quest) dlogPush(quest);
      // Only a tough fight or a guardian guards a relic. Everyone else leaves food for thought, or food.
      const pool=b.elite || nodeOf(j.delve).kind==="end" ? Object.keys(RELICS).filter(k=>!j.relics.includes(k)) : [];
      const options=[];
      while (pool.length && options.length<3) options.push(pool.splice(hash(j.seed+":"+j.kills+":"+options.length)%pool.length,1)[0]);
      j.reward={xp,felled:b.foes.filter(k=>FOES[k].boss),drill:Math.round(xp*.4),options,spoils:b.spoils,why,closer,fresh,fallen:b.party.filter(p=>!live().includes(p.key)).map(p=>p.key)};
      fillGuest(); j.watch++; updateSight();
      if(!options.length) j.reward.camp=campIdea(S,hash(j.seed+":camp:"+j.kills));
      save(); return resume();
    }
    const quest=deed("brawl"); if(quest) html+=`<p class="goal">${quest}</p>`;
    j.watch++; const most = Math.max(...Object.values(gain));
    const cup=b.cup>=0 ? cupResult(b.cup,winMatch(S,b.cup,hash(j.seed+":cup:"+b.cup)),t,tr) : "";
    html = triumph(S,live(),gain,tr("Victory!","Chiến thắng!"),most ? cup ? `+${most} XP` : `+${most} XP · ${tr(`The Arena teaches up to level ${arenaLevel(S)}.`,`Đấu trường dạy được tới cấp ${arenaLevel(S)}.`)}` : tr(`Nothing left to learn here past level ${arenaLevel(S)}. Real fights are outside town.`,`Từ cấp ${arenaLevel(S)} ở đây không còn gì để học. Muốn lên cấp nữa phải ra ngoài thị trấn.`),tr)+cup+newPages(fresh,tr)+bondNews(S,closer,tr)+html; }
  else { if (b.kind === "delve" && nodeOf(j.delve).kind !== "end") j.delve.open = false; if (b.kind === "town") j.node = j.prev;
    html = `<div class="card"><h3>${res.result === "defeat" ? tr("Humiliated","Muối mặt") : tr("A Standoff","Bất phân thắng bại")}</h3><p>${res.result === "defeat" ? tr("The party limps back to the last safe place, embarrassed but alive.","Cả đội tập tễnh về chỗ an toàn, xấu hổ nhưng còn sống.") : tr("Time ran out ([[Standoff]]). Both sides give up and wander off.","Đã hết giờ ([[Standoff]]), hai bên bỏ cuộc rồi ai về nhà nấy.")}</p></div>`.replace(/\[\[(.+?)\]\]/g, (_, w) => kw(`[[${w}]]`)); }
  $(".statusbar").hidden=true; $("#after").innerHTML = `${html}${whyBox(why, res.result==="victory"?tr("How it went","Trận vừa rồi"):tr("Why it was lost","Vì sao chưa thắng"))}<p><button class="primary" data-act="afterbattle">${tr("Continue","Tiếp tục")}</button></p>`; save(); $("#after").scrollIntoView({block:"nearest"});
}

// ---------- End ----------
function endScreen() {
  const j = J(), o = j.over;
  app.innerHTML = `<div class="paper card"><div class="mast">${tr("The Daily Misfortune","Vận Rủi Hằng Ngày")}</div><h2>${o.win ? tr(...(REGIONS[j.route]??REGIONS.marsh).title) : tr(`${C(j.main).name.toUpperCase()} FALLS`,`${C(j.main).name.toUpperCase()} GỤC NGÃ`)}</h2>
  ${lastPicture(S,o.at??(REGIONS[j.route]?j.route:"marsh"),o.foe,tr)}
  ${j.personal?.stage===4 ? `<div class="finale"><h3>✦ ${tr(...chronicles[j.main].title)}</h3><button data-act="personal">${tr("Read your ending","Đọc kết cục của bạn")}</button></div>`:""}
  ${saga(S).step===3?`<div class="finale"><h3>★ ${tr("Main story","Cốt truyện chính")} · ${tr(...sagaChapter(S).title)}</h3><button class="primary" data-act="saga">${tr("Decide what happens next","Quyết định chuyện tiếp theo")}</button></div>`:""}
  ${o.win && j.dare?`<p class="seal-won d${j.dare.tier}">✦ ${o.seal?tr("New seal","Dấu mới"):tr("Won again","Thắng lần nữa")}: ${tr(...DARES[j.dare.tier-1].name)} · ${tr(...REGIONS[j.dare.at].name)}</p>`:""}${fallCard(S,tr)}<p>${o.how}</p>${errandLetter(S,tr)}${o.why?whyBox(o.why,tr("What went wrong","Vì sao thua")):""}<div class="run-tally">${[["★ "+score(j),tr("score","điểm")],[j.kills||0,tr("foes beaten","địch đã hạ")],[j.steps||0,tr("stops walked","chặng đã đi")],[j.relics.length,tr("relics","cổ vật")]].map(([n,name])=>`<span><b>${n}</b><small>${name}</small></span>`).join("")}</div>${!o.win ? `<p><i>${tr("Epitaph","Văn bia")}:</i> ${o.epitaph ? o.epitaph : tr("choose how your leader is remembered:","chọn cách đội trưởng được nhớ tới:")}</p>${o.epitaph ? "" : [tr("They were brave, most of the time.","Người này dũng cảm, ít ra là phần lớn thời gian."), tr("They arrived late, as usual.","Người này lại tới muộn như mọi khi."), tr("Somebody still owes them an apology.","Vẫn còn người nợ họ một lời xin lỗi.")].map(e => `<button class="small" data-act="epitaph" data-e="${e}">${e}</button>`).join(" ")}` : ""}
  ${S.pendingReissue?.length ? `<h3>${tr("Corrections (next journey)","Đính chính (hành trình sau)")}</h3>${(S.pendingReissue ?? []).map(k => `<p class="tip">${C(k).name} ${tr("will be back next time, but upset. Find them in town and make amends before they join you again.","sẽ trở lại ở hành trình sau nhưng còn giận. Tìm họ trong thị trấn và làm hòa thì họ mới đi cùng.")}</p>`).join("")}` : ""}
  <div class="what-next ${o.win?"":"again"}">${o.win && !j.daily?`<button class="primary" data-act="onward"><b>${tr("Carry on with this party","Đi tiếp với đội này")}</b><small>${tr("Keep your levels, relics and items. Everyone is healed. The leader can still fall next time.","Giữ nguyên cấp độ, cổ vật và vật phẩm, cả đội hồi đầy máu. Đội trưởng vẫn có thể gục ở chuyến sau.")}</small></button>`:""}
    <button class="${o.win && !j.daily?"":"primary"}" data-act="newjourney"><b>${tr("Start a new Journey","Hành trình mới")}</b><small>${!o.win?tr(`You keep ${S.unlocked.length} heroes, their callings, the story and your scores. Levels and relics start over.`,`Bạn giữ lại ${S.unlocked.length} nhân vật, nhánh thăng tiến, cốt truyện và điểm. Cấp độ và cổ vật thì bắt đầu lại.`):tr(`You start a new party at level 1 without relics. Your ${S.unlocked.length} heroes, their callings, the story and your scores stay.`,`Bạn lập đội mới từ cấp 1 và chưa có cổ vật. ${S.unlocked.length} nhân vật đã mở, nhánh thăng tiến, cốt truyện và điểm số vẫn còn.`)}</small></button></div></div>${muster()}`;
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
  ui.screen="town"; ui.sel=null; ui.notice=tr("You spend the night on pancakes and tall stories. Everyone is healed.","Cả đội ăn bánh kếp, kể chuyện chém gió suốt đêm và hồi đầy máu.");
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
  const note=$("#copied"); if(note) note.textContent=ok ? tr("The code is copied. Now paste it on the other device.","Đã chép mã. Giờ bạn dán mã đó trên máy kia.") : tr("Press and hold the code to copy it.","Bạn nhấn giữ vào mã để chép.");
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
  catch { sessionStorage.removeItem(TRIAL); info(`<p class="warn">${tr("This browser could not save the game, so nothing was changed.","Trình duyệt này không lưu được nên chưa có gì thay đổi.")}</p>`); }
  if(done) location.reload();
}

// ---------- Events (clicks) ----------
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el) return; const a = el.dataset.act, j = J();
  if(el.closest(".ledger")) dlg.close();
  if(!["stop","walk","enterdelve","ascend","fight","go"].includes(a)) sfx(["nextline","prevline","board","story","sidequest","inspect","book","personal","beasts","errandend"].includes(a)?"page":"tap");
  if (ui.screen === "setup" && ["unit", "tile", "peek"].includes(a)) { setupClick(e); return; }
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
      if (result) { save(); nav(); showBoard(chapter(S,k,tr,result)); if(result.complete) { sfx("ascend"); if(!reduced) confetti(dlgbody); } }
      break;
    }
    // Shows the place where the task is done. Going in is still the player's own step.
    case "deedgo": dlg.close(); ui.sel=el.dataset.id; render(); $("#place")?.scrollIntoView({block:"center"}); break;
    case "home": ui.screen="title"; ui.notice=""; render(); break;
    case "guide": guide(); break;
    case "book": info(cupRecord(S,tr)+beastLink(S,tr)+muster()+`<h3>${tr("Guild honours","Huy hiệu hội")}</h3>${[[tr("Toll breaker","Người mở cầu"),S.history.some(h=>h.win&&h.route==="bridge")],[tr("Vault raider","Người mở hầm bạc"),S.history.some(h=>h.win&&h.route==="crypt")],[tr("Library card holder","Chủ thẻ thư viện"),S.history.some(h=>h.win&&h.route==="regret")],[tr("Editor’s nemesis","Người thắng Tổng Biên Tập"),S.history.some(h=>h.win&&h.route==="press")],[tr("Guest of honour","Khách danh dự tiệc trùm"),S.history.some(h=>h.win&&h.route==="reunion")],[tr("Daily champion","Quán quân thử thách ngày"),S.history.some(h=>h.win&&h.daily)],[tr("Wick’s rescuer","Người cứu Wick"),S.unlocked.includes("wick")]].map(([name,won])=>`<span class="tag">${won?"★":"☆"} ${name}</span>`).join(" ")}`+scrapbook(S,tr)+`<h3>${tr("Journey records","Các hành trình đã qua")}</h3>${S.history.slice(-10).reverse().map(h=>`<p>${h.daily||"#"+h.n} · ${C(h.main).name} · ${h.win?"✓":"✕"} · ★ ${h.score??0}</p>`).join("")}`); break;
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
      newFloor(2); dlogPush(tr("This is a new floor, and the guardian waits at the end.","Bạn đã sang tầng mới. Trùm đang đợi ở cuối đường.")); save(); resume(); break;
    case "unswap": ui.swap=null; render(); break;
    case "prize": {
      const k=el.dataset.k;
      if (!j.reward) break;
      if (k==="heal") heal(.35);
      else if (k==="camp") { if(!j.reward.camp) break; const line=campCard(j.reward.camp)[3]; if(!useCamp(S)) break; dlogPush(line); updateSight(); sfx(["nurse","dawn"].includes(j.reward.camp.id)?"heal":"tap"); }
      else if (k==="drill" && j.reward.drill) live().forEach(who=>(j.xp[who]=(j.xp[who]??0)+j.reward.drill));
      else if (!j.reward.options.includes(k)) break;
      else if (j.relics.length<MAX_RELICS) j.relics.push(k);
      else if (j.relics.includes(el.dataset.out)) j.relics.splice(j.relics.indexOf(el.dataset.out),1,k);
      else { ui.swap=k; render(); window.scrollTo(0,0); break; }
      ui.swap=null; j.reward=null; save(); resume(); if(ui.screen==="delve" && !j.delve.open && nodeOf(j.delve).kind==="end") atEnd(nodeOf(j.delve)); break;
    }
    case "inspect": if(ui.screen==="pick" && j.offers.includes(el.dataset.k)) showBoard(dossier(el.dataset.k,tr)); break;
    case "main": dlg.close(); pickMain(el.dataset.k); break;
    case "personal": {
      const arc=chronicles[j.main];
      if(j.personal.stage===0 && ui.screen==="delve"){
        info(`<h2>${tr(...arc.title)}</h2><p>${tr(...arc.motive)}</p>
        <p>${tr("Retreat from a rest stop and go back to town to speak with","Rút lui ở trạm nghỉ rồi về thị trấn để gặp")} ${C(arc.witness).name}.</p>`);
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
      if(!d?.open || nodeOf(d).kind!=="event") break;
      const tale=taleOf(j,S.told), result=settleTale(S,tale,Number(el.dataset.i),roll,el.dataset.who);
      if(result) { d.open=false; d.tales=(d.tales??0)+1; updateSight(); }
      finishTale(result,tale); break;
    }
    case "townscene": {
      const id=el.dataset.id;
      if(TOWN[id]?.type!=="scene" || j.loc!=="town" || j.node!==id || j.done[id] || j.over) break;
      const tale=sceneOf(j,id,S.told), result=settleTale(S,tale,Number(el.dataset.i),roll,el.dataset.who);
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
        if(j.delve && !j.delve.open && j.delve.floor===lastFloor(j) && nodeOf(j.delve).kind==="end") { dlg.close(); arrive(); }
        else {render();openNovel();}
      }
      break;
    case "sulk": {
      const k=el.dataset.k;
      if(!sulking(S).includes(k) || j.encounter) break;
      j.prev=j.node; j.node=spotOf(k); ui.sel=j.node; save(); render(); showBoard(sulkScene(k)); break;
    }
    case "sorry": case "dinner": {
      const k=el.dataset.id, done=makeAmends(S,k,a,(hash(`${j.seed}:sorry:${k}`)%6)+1,el.dataset.who);
      if(!done) break;
      save(); nav(); render(); showBoard(sulkScene(k,done)); if(done.check) tumble(dlgbody,reduced); sfx("heal"); break;
    }
    case "amends": if(ready(S)>=3) break; dlg.close(); S.wary = S.wary.filter(k => k !== el.dataset.k); save(); render(); break;
    case "sel": ui.sel = el.dataset.id; ui.notice = ""; render(); document.querySelector(`.landmark[data-id="${ui.sel}"]`)?.focus({preventScroll:true}); if($("#place").getBoundingClientRect().top>innerHeight-180) $("#place").scrollIntoView({block:"nearest"}); break;
    case "go": { const land=el.dataset.land; goTown(el.dataset.id); if(land) dlgbody.querySelector(`.region[data-region="${land}"]`)?.scrollIntoView({block:"start"}); break; }
    case "ledger": if(ui.screen==="town" && !j.daily) showBoard(ledgerPage(S,tr)); break;
    case "cup": {
      const match=ui.screen==="town" && !j.done.brawl && cupBattle(S); if(!match) break;
      j.prev=j.node; j.node="brawl"; startSetup({...match,kind:"town",node:"brawl"}); break;
    }
    case "even": S.even=el.dataset.v==="1"; save(); { const y=dlg.scrollTop, open=dlgbody.querySelector(".side-trips")?.open; dlgbody.innerHTML=worldMap(S,lvl(j.main),tr); if(open) dlgbody.querySelector(".side-trips").open=true; dlg.scrollTop=y; dlgbody.querySelector(".pace .on")?.focus({preventScroll:true}); } break;
    case "enterdelve": sfx("page"); enterDelve(el.dataset.region,Number(el.dataset.dare)||0); break;
    case "advance": if(canAdvance(S,el.dataset.k) && live().includes(el.dataset.k)) showBoard(crossroads(el.dataset.k,tr,S.oldAdvances?.[el.dataset.k]!==undefined)); break;
    case "ascend": {
      const {k,i}=el.dataset;
      if(!canAdvance(S,k) || !["0","1"].includes(i)) break;
      (S.advances??={})[k]=Number(i);
      save(); render(); showBoard(ascended(k,Number(i),tr)); sfx("ascend"); if(!reduced) confetti(dlgbody);
      break;
    }
    case "quickstart": {
      const pair=quickPair(S); if(!pair) break;
      for(const k of pair) recruit(j,k);
      enterDelve("marsh"); window.scrollTo(0,0); break;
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
    case "settings": dlgbody.innerHTML = `<h2>${tr("Settings","Cài đặt")}</h2><p class="tip">${tr("These change the sound and how battles look. They never change who wins.","Chỉnh âm thanh và cách xem trận đấu. Không làm thay đổi thắng thua.")}</p>${soundSettings()}${motionSetting()}${presentationSettings(S.settings,"2")}<p><button data-act="transfer">⇄ ${tr("Play on another device","Chơi tiếp trên máy khác")}</button></p><p><button class="primary" data-act="closedlg">${tr("Done","Xong")}</button></p>`; dlg.showModal(); break;
    case "stop": if(ui.screen==="delve") chooseStop(el.dataset.id); break;
    case "walk": if(ui.stop) walkTo(ui.stop); break;
    case "visit": if(ui.screen==="delve") arrive(); break;
    case "skipstop": dlg.close(); closeStop(); break;
    case "vault": {
      if(!j.delve?.open || nodeOf(j.delve).kind!=="vault") break;
      const who=opener(); dlg.close();
      if(who) { sfx("key"); openLoot("vault",3); break; }
      const c=attempt(j,"force",6,(hash(`${j.seed}:vault:${j.delve.floor}:${j.delve.at}`)%6)+1,el.dataset.who), line=`${C(c.who).name}: 🎲 ${c.die}${c.mod?` + ${c.mod} = ${c.total}`:""}`;
      if(c.ok) { sfx("key"); openLoot("vault",3); break; }
      knock(j,c.who,-.12); j.xp[c.who]=(j.xp[c.who]??0)+LESSON; j.delve.open=false; sfx("bump");
      dlogPush(tr(`${line}. The door wins. ${C(c.who).name} is hurt but learns something (+${LESSON} XP).`,`${line}. Cánh cửa thắng. ${C(c.who).name} bị thương nhưng rút ra bài học (+${LESSON} XP).`)); save(); render(); break;
    }
    case "swapstall": case "paystall": {
      if(!j.delve?.open || nodeOf(j.delve).kind!=="trader") break;
      const [give,sell]=stock(), swap=a==="swapstall", at=j.relics.indexOf(el.dataset.k), got=swap?give:sell;
      if(!got || (swap ? at<0 : j.relics.length>=MAX_RELICS)) break;
      if(swap) j.relics.splice(at,1,got); else { for(const k of live()) { const hp=hpOf(k); j.hp[k]=Math.max(Math.min(hp,.15),hp-TOLL); } j.relics.push(got); }
      sfx("chest"); dlogPush(tr(`You traded it for ${RELICS[got].name}.`,`Đã đổi được ${t(RELICS[got].name)}.`)); dlg.close(); closeStop(); break;
    }
    case "rest": {
      if(!j.delve?.open || nodeOf(j.delve).kind!=="rest") break;
      if(el.dataset.k==="sleep") { heal(REST); sfx("heal"); endRest(tr("Everyone slept well and healed 50% HP.","Cả đội ngủ một giấc ngon và hồi 50% máu.")); }
      else if(CAMPFIRE[el.dataset.k]) { const done=byTheFire(S,el.dataset.k,drill()); if(!done) break; sfx(done.trade==="Flailer"?"level":"heal"); endRest(named(CAMPFIRE[done.trade].done,done.who),done.time); }
      else { const xp=drill(); live().forEach(k=>j.xp[k]=(j.xp[k]??0)+xp); sfx("level"); endRest(tr(`The training is done, and everyone gains ${xp} XP.`,`Tập xong, mỗi người nhận ${xp} XP.`)); }
      break;
    }
    case "retreat": { const d = j.delve, fall = d.fallen.filter(f => !f.gone); dlgbody.innerHTML = `<h2>${tr("Retreat","Rút lui")}</h2><p>${tr("You go back to town. XP, relics and loot are kept, and you can continue from this stop later. It costs a watch.","Bạn về thị trấn. XP, cổ vật và đồ nhặt được vẫn giữ, lần sau đi tiếp từ chính chặng này. Tốn một buổi.")}</p>${fall.length ? `<p class="warn">${tr("Fallen companions will be gone for this journey","Đồng đội đã gục sẽ rời hành trình này")}: ${fall.map(f => C(f.key).name).join(", ")}.</p>` : ""}<p><button class="primary" data-act="doretreat">${tr("Retreat","Rút lui")}</button> <button data-act="closedlg">${tr("Stay","Ở lại")}</button></p>`; dlg.showModal(); break; }
    case "doretreat": if(!j.delve || !canRetreat()) break; dlg.close(); leaveDelve(true); j.node = "tavern"; save(); render(); break;
    case "restore": {
      const d=j.delve, k=el.dataset.k, f=d?.open && nodeOf(d).kind==="rest" && d.fallen.find(x=>x.key===k && !x.gone && !x.noRestore); if(!f) break;
      heal(WAKE); d.fallen=d.fallen.filter(x=>x!==f); d.restored[k]=true; j.hp[k]=.5;
      if(j.party.length<2) j.party.push(k); else j.bench.push(k);
      sfx("ascend"); endRest(`${C(k).name} ${tr("is back on their feet at half HP, just as Clause 7 promised.","đứng dậy với nửa máu, đúng như Điều 7 đã hứa.")}`); break;
    }
    case "rescue": { dlg.close(); const d = j.delve, how = el.dataset.how ?? "quiet"; const c = attempt(j, "nimble", 6, (hash(j.seed + ":rescue") % 6) + 1, el.dataset.who), r = `${C(c.who).name}: 🎲 ${c.die}${c.mod ? ` + ${c.mod} = ${c.total}` : ""}`;
      if (how === "quiet" && c.ok) { dlogPush(`${r}. `+tr("The net comes loose without a sound.","Tấm lưới tuột ra không một tiếng động.")); d.open = false; freeWick(); save(); render(); }
      else { if (how === "quiet") dlogPush(`${r}. `+tr("The captors wake!","Bọn canh giữ tỉnh dậy!")); startSetup({ foes: ["netter", "netter"], lvl: 1, kind: "delve", captors: true, headStart: how === "quiet" ? { 0: 0, 1: 30 } : { 0: 0, 1: 0 }, start: "Frog Captors." }); } break; }
    case "style": case "swapstyle": {
      const k=el.dataset.k, p=ui.battle.party.find(x=>x.key===k), i=a==="style" ? Number(el.dataset.i) : 1-p.styleIndex;
      j.styles[k]=p.styleIndex=i; ui.told=k; ui.battle.sel=null;
      const h=C(k).styles[i].home; if(!ui.battle.party.some(q=>q!==p && q.col===h[0] && q.row===h[1])) { p.col=h[0]; p.row=h[1]; }
      render(); if(a==="swapstyle") $(`[data-act="swapstyle"][data-k="${k}"]`)?.focus({preventScroll:true}); break;
    }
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
  if (e.target.id === "mopopt" || e.target.id === "mopopt2") { S.settings.mopup = e.target.checked; save(); }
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
    const way=nexts(J().delve), i=way.findIndex(n=>n.id===ui.stop), turn={ArrowLeft:-1,a:-1,ArrowRight:1,d:1}[e.key];
    if(e.key==="Escape" && ui.stop) { ui.stop=null; render(); }
    if(turn && way.length) { e.preventDefault(); ui.stop=way[i<0 ? (turn>0?0:way.length-1) : (i+turn+way.length)%way.length].id; render(); $(`.stop[data-id="${ui.stop}"]`)?.focus({preventScroll:true}); }
    if(["ArrowDown","s"].includes(e.key)) { e.preventDefault(); if(i>=0) walkTo(ui.stop); else if(way.length===1) walkTo(way[0].id); else if(!way.length) arrive(); }
  }
});
document.addEventListener("click", e => { if (e.target.closest("#cutin")) replay && (replay.skipCut = true); });
dlg.addEventListener("cancel",()=>{ if (ui.screen==="town") render(); });
try { resume(); sessionStorage.removeItem(TRIAL); }
catch(e) { if(!undoTrial()) throw e; }
if (["localhost","127.0.0.1"].includes(location.hostname)) window.__p = { nowPlaying, S: () => S, ui: () => ui, J, walkTo, arrive, enterDelve, finishJourney, save, render };
