import { beginChronicle, chronicles, follow, progress } from "./engine/chronicle.js";
import { lines, tracker, visualNovel } from "./novel.js";
import { setDouble } from "./ultimate.js";
import { icon } from "./icons.js";
import { townMap, placeNames } from "./town-map.js";
import { previewTownEvent, settleTownEvent } from "./engine/town.js";
import { board, chapter, fitRow, sideLog } from "./board.js";
import { confetti } from "./scene.js";
import { accept, notify, placeOf } from "./engine/petition.js";
import { decide } from "./engine/stories.js";
import { areaScreen, focusOf, sceneFor, placeName } from "./area-ui.js";
import { heroOrder, heroesScreen, heroSheet, joinedSheet, offerButton, offerSheet, relicSheet } from "./heroes-ui.js";
import { AREAS, ORDER, areaOf, bossOf, cleared, dailyStage, fightXp, lawOf, mightOf, nextFinal, rate, record, stageLevel, stageMap, stageNo, stageOpen, stageXp, starsOf, nextStage, tierOpen } from "./engine/areas.js";
import { chooseHero, draw, field, gainRelic, offerOf, promise, wear, HEROES, waiting } from "./engine/collection.js";
import { squad, teamOf, topLevel } from "./engine/squad.js";
import { afterFight, beforeBoss, extraXp, giftsOf, openStage, promised } from "./engine/perks.js";
import { CHARACTERS, CLASSES, ROLES, STORIES, FOES, FORMATIONS, TOWN, ITEMS, RELICS, MAX_RELICS, matches } from "./data.js";
import { buildSetup, simulate, firstTargets, foeAims, rangeTiles, describeShape, attackRange } from "./sim.js";
import { encounterIntro, animateWalk, foeName, stopName, stopText, trail } from "./crawl.js";
import { relicArt } from "./relic-art.js";
import { enter, step, nexts, nodeOf } from "./path.js";
import { turned, stageHtml, tilesSvg, aimsSvg, fitStage, Replay, preload, preloadFoes, preloadScenes, token } from "./stage.js";
import { kw, hooks, setLang, label } from "./kw.js";
import { demo, shown, called } from "./engine/demo.js";
import { MARKS } from "./content/traits.js";
import { LAWS } from "./content/laws.js";
import { REGIONS, regionOf } from "./engine/regions.js";
import { fireIdeas, byTheFire, GUARD, LIGHT, NIBBLE, HARD, SNARE } from "./engine/fire.js";
import { CAMPFIRE, FIRESIDES } from "./content/story/fire.js";
import { rehearse, mood, shift } from "./engine/rehearse.js";
import { scout } from "./engine/scout.js";
import { scoutSheet } from "./scout-ui.js";
import { crewHtml } from "./crew.js";
import { LAST_WORDS } from "./content/story/lastwords.js";
import { campIdea, useCamp, NURSE, NAP, TUTOR } from "./engine/camp.js";
import { branchAt, triumph, crossroads, ascended, canAdvance, stageResult } from "./screens.js";
import { levelAt, arenaXp, joinLevel } from "./engine/levels.js";
import { CUP } from "./content/story/cup.js";
import { arenaLevel, cupBattle, practice, winMatch } from "./engine/cup.js";
import { ledgerPage, ledgerPercent, nextUp } from "./ledger-ui.js";
import { cupCard, cupRecord, cupResult, houseRule, teamName } from "./cup-ui.js";
import { checkOption, checkRule, checkSum, tumble } from "./checks-ui.js";
import { testers, attempt, knock, LESSON } from "./engine/checks.js";
import { falls, recordFall, fallScript, leaveGift, openGift, standOf } from "./engine/falls.js";
import { fallScene, fallCard, giftResult } from "./falls-ui.js";
import { shareWin, agree, habitsIn, talkOf } from "./engine/bonds.js";
import { bondScene, bondNews, habitResult, habitLine } from "./bonds-ui.js";
import { GIFTS } from "./content/story/falls.js";
import { lesson } from "./engine/lesson.js";
import { forteCard, forteTag } from "./forte-ui.js";
import { forteOf } from "./content/fortes.js";
import { branchOf } from "./content/advance.js";
import { threats, threatLine, standAdvice, lessonLine, coachLine, recap, whyBox, bossCard, foeSkills } from "./insight.js";
import { localize } from "./locale.js";
import { recordBeasts, helps } from "./engine/errands.js";
import { errandLetter, errandScene, errandLines, newPages, beastBook, beastLink } from "./errands-ui.js";
import { saga, advance, chapter as sagaChapter, meeting } from "./engine/saga.js";
import { sceneOf, taleOf, previewTale, settleTale } from "./engine/tales.js";
import { sagaBanner, sagaGoal, personFor, sagaScript, sagaScene, sagaResult, taleCard, taleResult, scrapbook, gainText } from "./saga-ui.js";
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
  // A new day in town opens every place again.
  if(S.J) { const day=Math.floor(S.J.watch/2); if(S.J.day!==day) { S.J.day=day; S.J.done={}; } }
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
// Out in a stage only those still standing count.
const live = () => squad(J());
const lvl = k => levelAt(J().xp[k] ?? 0);
const hpOf = k => J().hp[k] ?? 1;
const C = k => CHARACTERS[k];
const chip = k => `<span class="chip" style="background:${CLASSES[C(k).cls].color}44">${CLASSES[C(k).cls].glyph} ${label(C(k).cls)}</span><span class="chip role">${ROLES[C(k).role]} ${label(C(k).role)}</span>`;
const face = k => `<span class="mini">${token(k,"100%",branchAt(S,k))}</span>`;
// Returns a line to show when something the party did completes the tracked recruit deed.
const deed = kind => {
  const id=notify(S,kind);
  return id ? tr(`◆ Quest updated: ${C(id).name} is impressed. Go finish the story.`,`◆ Nhiệm vụ cập nhật: ${C(id).name} đã bị thuyết phục. Đi kết thúc câu chuyện nhé.`) : "";
};
// The town map first: it is the next thing a player sees. Battle poses follow once it is in.
preloadScenes(isNight() ? "dusk" : "town").then(preload);

// ---------- Stages ----------
// HP belongs to a stage: everyone walks in fresh and walks out fresh, however it went.
function enterStage(id,tier=0,date=null) {
  const j=J(); if(!REGIONS[id] || j.delve || j.encounter || j.over || !date && !stageOpen(S,id,tier)) return;
  const day=date && dailyStage(S,date,topLevel(j));
  dlg.open && dlg.close(); ui.notice="";
  j.daily=date; j.hp={}; j.loc="delve"; S.journeys++;
  const roll=i=>hash(date ? [date,i].join(":") : [j.seed,S.journeys,id,tier,i].join(":"));
  j.delve=enter({region:id,tier,level:day ? day.level : stageLevel(id,tier),might:day ? day.might : mightOf(id,tier),fallen:[],log:[]},stageMap(date?{...S,stages:{[id]:[1]}}:S,id,tier,roll));
  openStage(S); const gift=openGift(S);
  if(gift) ui.notice=`✦ ${tr("The gift you left","Món quà bạn để lại")}: ${tr(...GIFTS[gift].gain)}`;
  walkOn();
}
const offerRoll=(id,tier)=>i=>hash([J().seed,"offer",id,tier,i].join(":"));
// The three who wait at the end of the next area are settled the first time anyone could see them.
function lookAhead() {
  const f=nextFinal(S); if(!f) return; const was=JSON.stringify(S.eyeing);
  waiting(S,f.area,f.tier,offerRoll(f.id,f.tier)); if(JSON.stringify(S.eyeing)!==was) save();
}
const xpFor=share=>Math.round(share*(1+extraXp(S)+(J().study?.5:0)));
// Leaves the stage in any way. Only what was learned and found stays.
function leaveStage() {
  const j=J(); j.delve=null; j.hp={}; j.loc="town"; j.daily=null; j.reward=null; j.watch++;
  for(const k of ["encounter","charge","prep","snare"]) delete j[k];
}
function finishStage(win,{foe=null,why=null,foes=[]}={}) {
  const j=J(), d=j.delve, id=d.region, tier=d.tier, team=teamOf(j), hps=team.map(k=>d.fallen.includes(k)?0:hpOf(k)), had=j.daily?0:starsOf(S,id,tier);
  const stars=win ? rate(hps) : 0, day=j.daily, area=areaOf(id), final=area.final===id;
  if(win) progress(S,"cross");
  const first=win && !day && record(S,id,tier,stars), told=win && !day && advance(S,"region",id);
  const roll=offerRoll(id,tier);
  const offered=first && final && promise(S,area.id,tier,roll).length>0, given=win ? promised(S,roll(9)) : [];
  if(win && day) { S.daily={date:day,stars:Math.max(stars,S.daily?.date===day?S.daily.stars:0)}; }
  S.history=[...S.history,{win,route:id,tier,...(day?{daily:day}:{})}].slice(-50);
  j.over={win,id,tier,stars,had,first,daily:day,standing:hps.every(x=>x>0),healthy:hps.every(x=>x>.5),xp:d.earned??0,gain:d.gains??{},foe:foe??foes[0]??null,felled:win?foes.filter(k=>FOES[k].boss):[],why,offered,given,closer:d.closer??[],fresh:d.fresh??[]};
  if(win) { delete j.study; } else if(!day) recordFall(S,foes,REGIONS[id].art?"expedition":id);
  const levelled=win && team.some(k=>levelAt((j.xp[k]??0)-(j.over.gain[k]??0))<lvl(k));
  leaveStage(); ui.screen="end"; dlg.open && dlg.close(); save(); render();
  if(levelled) setTimeout(()=>sfx("level"),900);
  if(win && !reduced && (first || j.over.felled.length)) confetti($(".result"));
  if(j.personal?.stage===4) openNovel(); else if(told && !reduced) openSaga();
}
// XP is paid at once, and remembered so the last page can show the whole stage.
function learn(gain) {
  const j=J(), d=j.delve; d.gains??={};
  for(const [k,n] of Object.entries(gain)) { j.xp[k]=(j.xp[k]??0)+n; d.gains[k]=(d.gains[k]??0)+n; }
}
const leaveEnd=()=>{ J().over=null; };

// ---------- chrome ----------
// Every screen puts itself in place. The browser's own memory of the scroll position would undo that after a reload.
history.scrollRestoration="manual";
function nav() {
  const j = J(), set = S.settings, home = ui.screen === "title", playing = ["battle","demo"].includes(ui.screen);
  document.body.dataset.screen = ui.screen;
  const where=j?.delve && !home ? regionOf(j) : "", scene=where || ui.screen==="areas" ? sceneFor(where || ui.view.stage) : "";
  document.body.classList.toggle("marsh", !!where);
  document.body.classList.toggle("regret", where==="regret");
  document.body.classList.toggle("press", where==="press");
  document.body.classList.toggle("side-trip",!!scene);
  document.body.style.setProperty("--expedition",scene ? `url(${new URL(scene,document.baseURI).href})` : "");
  setDouble(j?.main);
  music(home ? "title" : ui.screen==="demo" ? "battle" : ui.screen==="battle"||ui.screen==="setup" ? (ui.battle.foes.some(f=>FOES[f].boss)?"boss":"battle") : ui.screen==="end" ? "story" : where ? areaOf(where)?.id==="marsh" ? "marsh" : "crypt" : "town");
  document.documentElement.lang = set.lang;
  $("#nav").innerHTML = (!home ? `<span>${icon(isNight()?"moon":"sun")} ${isNight() ? tr("Night","Đêm") : tr("Day","Ngày")} ${1+Math.floor(j.watch/2)}</span>` : "") +
    (playing ? "" : `${!home ? `<button data-act="home" aria-label="${tr("Title screen","Màn hình chính")}">${icon("inn")}</button>` : ""}
     <button data-act="guide" aria-label="${tr("How to play","Cách chơi")}"><b>?</b></button>
     <select id="lang" aria-label="${tr("Language","Ngôn ngữ")}"><option value="en" ${set.lang==="en"?"selected":""}>EN</option><option value="vi" ${set.lang==="vi"?"selected":""}>VI</option></select>
     <button data-act="settings" aria-label="${tr("Settings","Cài đặt")}">${icon("settings")}</button>`);
  // The four main places sit at the bottom of the screen, where a thumb already is.
  const dock=$("#dock"), shown=["town","areas","heroes"].includes(ui.screen), todo=progressOf(), wants=offerOf(S) || teamOf(j).some(k=>canAdvance(S,k));
  dock.hidden=!shown; document.body.classList.toggle("docked",shown);
  if(shown) dock.innerHTML=[["town","town",icon("inn"),tr("Town","Thị trấn")],["areas","areas",icon("areas"),tr("Areas","Khu vực")],["heroes","heroes",icon("heroes")+(wants?'<i class="dot"></i>':""),tr("Heroes","Tướng")],["ledger","ledger",icon("tasks"),`${tr("To do","Sổ việc")} ${todo}%`]]
    .map(([id,act,mark,name])=>`<button data-act="${act}" class="${ui.screen===id?"on":""}" ${ui.screen===id?'aria-current="page"':""}>${mark}<span>${name}</span></button>`).join("");
}
function render() {
  const changed = document.body.dataset.screen !== ui.screen;
  nav(); document.body.classList.toggle("night", ui.screen!=="title" && (isNight() || !!ui.battle?.dark && ["setup","battle"].includes(ui.screen)));
  ({ title, town: townScreen, areas, heroes, delve: delveScreen, setup, battle: battleScreen, demo: demoScreen, end: endScreen, reward })[ui.screen]();
  if (ui.notice) { const n = document.createElement("div"); n.className = "card note"; n.setAttribute("role", "status"); n.innerHTML = kw(ui.notice); app.prepend(n); }
  if (changed) { window.scrollTo(0, 0); app.focus({preventScroll:true}); }
}
const edicts = ["fog","rush","festival"];
const edict = date => date && edicts[Math.floor(Date.parse(date)/86400000)%edicts.length];
const edictText = date => ({
  fog:tr("There is thick fog today, so skills on both sides miss more often.","Hôm nay sương dày nên kỹ năng của cả hai bên dễ trượt hơn."),
  rush:tr("The foes are waiting for you today, so they act sooner in every fight.","Hôm nay địch rình sẵn nên trận nào chúng cũng được ra tay sớm hơn."),
  festival:tr("It is a festival day. The party starts every fight with 25 ultimate gauge.","Hôm nay có lễ hội. Trận nào cả đội cũng có sẵn 25 điểm tuyệt chiêu.")
})[edict(date)];
const today = () => new Date().toISOString().slice(0,10);
const isFresh = () => !S.journeys && !S.J.watch && !Object.keys(S.petitions??{}).length && !S.saga.step && !S.saga.at && !S.J.encounter;
const progressOf = () => ledgerPercent(S);
function title() {
  const fresh=isFresh();
  app.innerHTML = `<section class="cover">
    <div class="sparks" aria-hidden="true">${Array.from({length:28},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${i*.76}s;animation-duration:${6+i%7}s"></i>`).join("")}</div>
    <div class="menu"><div class="edition">✦　${tr("The Daily Misfortune","Vận Rủi Hằng Ngày")}　✦</div>
    <h2>Mudwick<br><span>Muster</span></h2>
    <p>${tr("Three unlikely heroes and one unpaid toll.","Ba anh hùng bất đắc dĩ và một món nợ qua cầu.")}</p>
    <button class="primary" data-act="continue">${fresh?tr("Start","Bắt đầu"):tr("Continue","Chơi tiếp")}　◆</button>
    <button data-act="book">${tr("Records","Kỷ lục")}</button>
    ${fresh?`<button data-act="transfer">⇄ ${tr("Continue from another device","Chơi tiếp từ máy khác")}</button>`:""}
    ${deviceStill.matches && !S.settings.motion?`<p class="still-note">${tr("This device asks for less motion, so animations are off.","Máy bạn đang bật Giảm chuyển động nên hoạt họa đang tắt.")} <button data-act="motionon">${tr("Turn on in the game","Bật trong game")}</button></p>`:""}</div></section>`;
}
function info(html) {
  dlgbody.innerHTML = html + `<p><button class="primary" data-act="closedlg">${tr("Close","Đóng")}</button></p>`;
  dlg.showModal();
}
function guide() {
  info(`<h2>${tr("How to play","Cách chơi")}</h2><ol>
  <li>${tr("There are five areas with seven stages each. A stage is two ordinary fights and one boss. HP only counts inside the stage: everybody starts it healthy and is healthy again when it ends.","Có năm khu vực, mỗi khu vực bảy màn. Một màn gồm hai trận thường và một trận trùm. Máu chỉ tính trong màn đó: vào màn ai cũng đầy máu, ra khỏi màn ai cũng khỏe lại.")}</li>
  <li>${tr("Losing costs nothing. You can try the same stage again at once, with another team if you like. You get up to three stars: for winning, for having nobody fall, and for ending with everyone above half HP.","Thua không mất gì cả. Bạn có thể đánh lại ngay, và đổi đội hình nếu muốn. Mỗi màn có ba sao: thắng được một sao, không ai gục được thêm một, cuối màn ai cũng còn trên nửa máu thì đủ ba.")}</li>
  <li>${tr("You take any three heroes you own. Nobody is the leader. Beat the last stage of an area to choose one new hero out of three. Guild quests let you recruit exactly the hero you want. New heroes start close to the level of your best one.","Bạn mang theo ba tướng bất kỳ mình đang có, không ai là đội trưởng. Qua màn cuối của một khu vực thì được chọn 1 trong 3 tướng mới. Còn làm nhiệm vụ hội thì mời được đúng tướng mình thích. Tướng mới vào đội có cấp gần bằng tướng mạnh nhất của bạn.")}</li>
  <li>${tr("Before a fight, choose a style for each hero and tap a hero, then a tile, to move them. Red lines show who the foes are after. The fight then plays by itself.","Trước mỗi trận, bạn chọn lối đánh cho từng tướng, rồi chạm vào tướng và chạm vào ô để dời chỗ. Đường đỏ cho biết địch đang nhắm vào ai. Sau đó trận đấu tự diễn ra.")}</li>
  <li>${tr("Between fights you may eat, talk the fight over or do something else useful. Some stages also have a meeting, a chest, a rest stop or an iron door on the first visit.","Giữa các trận, bạn được chọn ăn uống, rút kinh nghiệm hoặc làm một việc có ích khác. Lần đầu vào, vài màn còn có chuyện dọc đường, rương, trạm nghỉ hoặc cửa sắt.")}</li>
  <li>${tr(`Relics are rare and you keep them for good, but you can only wear ${MAX_RELICS} at a time. At level 10 a hero Advances and picks one of two callings for good. Levels go up to 20.`,`Cổ vật rất hiếm và bạn giữ chúng mãi, nhưng mỗi lúc chỉ mang được ${MAX_RELICS} món. Tới cấp 10, tướng được Thăng tiến và chọn một trong hai nhánh, chọn rồi không đổi lại được. Cấp cao nhất là 20.`)}</li>
  <li>${tr("In town, ★ is the main story, ◆ is a guild quest and ✦ is the personal story of one hero. Heroes who win together become friends and learn to fight side by side.","Ở thị trấn, ★ là cốt truyện chính, ◆ là nhiệm vụ hội, ✦ là chuyện riêng của một tướng. Tướng nào hay thắng cùng nhau sẽ thân nhau hơn và biết cách phối hợp khi đánh.")}</li>
  <li>${tr("Your save stays in this browser. To play on another device, get a code in Settings.","Tiến trình được lưu ngay trên trình duyệt này. Muốn chơi tiếp ở máy khác, bạn lấy mã trong Cài đặt.")}</li></ol>`);
}
// The third idea after an ordinary win: [mark, name, what it does, line for the log].
function campCard({id,who}) {
  const name=who && !who.includes("+") ? C(who).name : "", pair=who?.includes("+") ? who.split("+").map(k=>C(k).name) : ["",""], pct=Math.round((J().hp[who]??1)*100);
  return ({
    nurse:["✚",tr(`Look after ${name}`,`Chăm riêng ${name}`),tr(`They have ${pct}% HP left. This heals ${NURSE*100}%, but only for them.`,`${name} chỉ còn ${pct}% máu. Một mình ${name} được hồi ${NURSE*100}% máu.`),tr(`${name} is bandaged up.`,`${name} đã được băng bó.`)],
    spark:["⚡",tr("Warm up properly","Khởi động thật kỹ"),tr("Your party moves sooner in the next fight.","Trận tới phe mình được ra tay sớm hơn."),tr("Everyone is warmed up.","Cả đội đã nóng người.")],
    scout:["◎",tr("Climb a tree","Trèo cây nhìn đường"),tr("You look over the ground first, so everyone starts the next fight with 25 ultimate gauge.","Bạn xem trước địa hình, nên trận sau cả đội có sẵn 25 điểm tuyệt chiêu."),tr("Everyone knows what is coming.","Ai cũng biết trước sắp gặp gì.")],
    dawn:["☀",tr("Wait for morning","Đợi trời sáng"),tr(`Night turns to day and everyone heals ${NAP*100}%. Costs 1 watch.`,`Đêm chuyển thành ngày, cả đội hồi ${NAP*100}% máu. Tốn 1 buổi.`),tr("The sun is up.","Trời sáng rồi.")],
    tutor:["✎",tr(`Teach ${name}`,`Kèm riêng ${name}`),tr(`The hero with the lowest level gains ${TUTOR*J().reward.drill} XP.`,`Người đang kém cấp nhất nhận ${TUTOR*J().reward.drill} XP.`),tr(`${name} took notes.`,`${name} đã chép bài đầy đủ.`)],
    tales:["♥",tr("Swap stories","Ngồi kể chuyện"),tr(`${pair[0]} and ${pair[1]} grow closer, as if they had won once more together.`,`${pair[0]} và ${pair[1]} thân nhau hơn, như vừa thắng chung thêm một trận.`),tr(`${pair[0]} and ${pair[1]} laughed for an hour.`,`${pair[0]} và ${pair[1]} cười suốt cả tiếng.`)]
  })[id];
}
// Who waits further on, so that the choice after a win has a reason. The trail before a fight shows the same foes.
function upNext(d) {
  if(!d) return ""; const on=nodeOf(d)?.next[0], via=on && nodeOf(d,on), n=via && !via.foes ? nodeOf(d,via.next[0]) : via; if(!n?.foes) return "";
  const mark=MARKS[n.trait], stop={rest:tr("After a rest stop","Sau trạm nghỉ"),chest:tr("After a chest","Sau rương kho báu"),vault:tr("After an iron door","Sau cửa sắt"),event:tr("After a meeting","Sau một chuyện dọc đường"),captive:tr("After a captive","Sau chỗ có người bị bắt")}[via.kind];
  return `<div class="upnext ${n.kind==="end"?"boss":""}"><span class="who">${n.foes.map(k=>token(k,"40px")).join("")}</span><span><small>${stop??tr("Coming up","Sắp tới")}</small><b>${n.kind==="end"?tr("Boss fight","Đấu trùm"):tr("Second fight","Trận thứ hai")}${mark?` <em>${mark.mark} ${tr(...mark.name)}</em>`:""}</b></span></div>`;
}
function reward() {
  const j = J(), felled=(j.reward.felled??[]).filter(k=>LAST_WORDS[k]), fit=live().every(k=>hpOf(k)>=.995);
  const relic = (k, extra, note="") => `<button class="opt relic-pick" data-act="prize" data-k="${k}" ${extra}>${relicArt(k,"84px")}<span><b>${t(RELICS[k].name)}</b><small>${kw(t(RELICS[k].text))}</small>${note}</span></button>`;
  const why = j.reward.loot ? "" : whyBox(j.reward.why, tr("How it went","Trận vừa rồi"));
  // Nobody needs supper at full health, so it goes last then.
  const supper=`<button class="opt" data-act="prize" data-k="heal"><i>♥</i><b>${tr("Hot supper","Bữa tối nóng hổi")}</b><small>${fit?tr("Everyone is already at full HP.","Cả đội đang đầy máu rồi."):tr("Everyone heals 35% HP.","Cả đội hồi 35% máu.")}</small></button>`;
  app.innerHTML = `<section class="choice"><div>${j.reward.loot ? `<h2>${j.reward.loot==="boss"?tr("The boss left something behind","Trùm để lại món này"):j.reward.loot==="vault"?tr("The iron door swings open","Cánh cửa sắt mở ra"):tr("The chest opens","Chiếc rương mở ra")}</h2>` : triumph(S,live(),j.reward.xp,felled.length?tr("Boss beaten!","Hạ trùm rồi!"):tr("Victory!","Chiến thắng!"),`+${j.reward.xp} XP`,tr,felled)}
  ${j.reward.fallen?.length?`<p class="warn">${j.reward.fallen.map(k=>C(k).name).join(", ")} ${tr("fell and will sit out the rest of this stage.","đã gục và phải nghỉ tới hết màn.")}</p>`:""}${j.reward.loot?"":bondNews(S,j.reward.closer,tr)+newPages(j.reward.fresh,tr)}${why}
  ${j.reward.options.length?`<h3>${tr("A relic! Choose one","Có cổ vật! Mời bạn chọn một món")}</h3>`:""}
  ${j.reward.options.map(k=>{ const with_=matches(k,S.relics); return relic(k,"",with_.length?`<small class="fits">⇄ ${tr("Works well with","Hợp với")} ${with_.map(x=>t(RELICS[x].name)).join(", ")}</small>`:""); }).join("")}
${j.reward.drill?`</div><div class="next-steps">${upNext(j.delve)}${fit?"":supper}
  <button class="opt" data-act="prize" data-k="drill"><i>▲</i><b>${tr("Talk it over","Rút kinh nghiệm")}</b><small>+${j.reward.drill} XP ${tr("for everyone","cho cả đội")}</small></button>
  ${j.reward.camp?(([mark,name,text])=>`<button class="opt camp" data-act="prize" data-k="camp"><i>${mark}</i><b>${name}</b><small>${text}</small></button>`)(campCard(j.reward.camp)):""}${fit?supper:""}</div>`:"</div>"}</section>`;
  if(felled.length && !reduced && ui.cheered!==j.reward.xp+j.seed+j.kills) { ui.cheered=j.reward.xp+j.seed+j.kills; confetti($(".triumph")); }
}
function heal(amount) {
  for (const k of live()) J().hp[k] = Math.min(1,hpOf(k)+amount);
}
function resume() {
  const j=J(); beginChronicle(S); ui.view??=focusOf(S);
  if(j.encounter && !j.over) { ui.battle=j.encounter; ui.screen="setup"; ui.notice=""; return render(); }
  ui.screen=j.over ? "end" : j.reward ? "reward" : j.delve ? "delve" : isFresh() ? "areas" : "town";
  ui.sel=null; render();
}
// ---------- Areas and heroes ----------
function areas() {
  lookAhead();
  const day=today(), won=S.daily?.date===day ? S.daily.stars : 0, id=dailyStage(S,day,topLevel(J())).id;
  app.innerHTML=areaScreen(S,ui.view,tr,{daily:`${placeName(id,tr)}. ${won?`★ ${won}/3`:tr("A new one every day.","Mỗi ngày một màn khác.")}`});
  const chip=$(".area-chips .on"); chip?.parentElement.scrollTo({left:chip.offsetLeft-chip.parentElement.clientWidth/2+chip.clientWidth/2});
  preloadFoes([]);
}
// Owned heroes turn in the order of the page behind; anybody else is looked at alone.
function openHero(k) {
  const cls=ui.view?.cls??"", list=heroOrder(S,cls); showBoard(heroSheet(S,k,tr,list.includes(k)?list:heroOrder(S)));
}
function heroes() { lookAhead(); app.innerHTML=heroesScreen(S,ui.view,tr,t); }
function goAreas(id,tier=0) {
  ui.view=id && REGIONS[id] ? {...ui.view,area:areaOf(id).id,stage:id,tier:stageOpen(S,id,tier)?tier:0} : {...ui.view,...focusOf(S)};
  ui.screen="areas"; ui.notice=""; render();
}

// ---------- Town ----------
function townScreen() {
  preloadScenes("cast","town","dusk","marsh","delve");
  const j=J(), sel=ui.sel??j.node, waiting=meeting(S)?.place ?? (saga(S).step===2?"marsh":null);
  app.innerHTML=`<div class="town-title"><h2>Mudwick</h2></div>
    <div class="goals">${offerButton(S,tr)}${sagaBanner(S,tr,{focus:!offerOf(S),level:topLevel(j),after:nextUp(S,tr)})}${tracker(j,tr)}${sideLog(S,tr)}</div><div class="borough">${townMap(j,sel,tr,S.petition && placeOf(S,S.petition),waiting)}
      <aside id="place" class="${ui.sel?"open":""}" aria-live="polite">${townPanel(sel)}</aside>
      <div class="company">
      ${j.charge || j.prep ? `<p class="tip">${[j.prep && tr(`The party has ${j.prep} ultimate gauge ready for the next fight.`,`Trận tới cả đội có sẵn ${j.prep} điểm tuyệt chiêu.`),j.charge && tr("Your party moves sooner in the next fight.","Trận tới phe mình được ra tay sớm hơn.")].filter(Boolean).join(" ")}</p>`:""}
      ${j.items.length?`<p class="tip">${tr("Items","Vật phẩm")}: ${j.items.map(i=>t(ITEMS[i])).join(", ")}</p>`:""}
      <details class="gazette"><summary>${tr("The Classifieds","Rao vặt")}</summary>${classifieds()}</details></div>
    </div>`;
}
function townPanel(id) {
  const n = TOWN[id], j = J(), here = j.node === id, done = j.done[id], night = isNight();
  const descriptions={
    tavern:tr("Your heroes sit here between stages and argue about the bill.","Các tướng ngồi đây khi không đi đánh và cãi nhau xem ai trả tiền."),
    inn:tr("Sleep until dawn. Every place in town opens again in the morning.","Bạn ngủ tới sáng. Sáng ra mọi nơi trong thị trấn lại mở cửa."),
    ferry:tr("Travellers wait for a boat here. Some of them have waited for years.","Khách đi đường đợi thuyền ở đây. Có người đợi mấy năm rồi."),
    customs:night?tr("The guards are sleepy. Sneak in to get a permit.","Lính gác đang buồn ngủ. Lẻn vào lấy giấy phép."):tr("Get a permit here. It opens the iron doors out in the stages.","Bạn lấy giấy phép ở đây để mở các cửa sắt trong màn chơi."),
    library:tr("Half of it sank in 1204. Ada runs the other half.","Một nửa thư viện chìm từ năm 1204. Ada trông coi nửa còn lại."),
    square:tr("Everyone passes through. Some of them have been waiting for you.","Ai cũng đi ngang qua đây. Vài người trong số họ đang đợi bạn."),
    newsroom:tr("The Daily Misfortune. Tomorrow’s disasters, on sale today.","Tòa báo Vận Rủi Hằng Ngày. Tai họa ngày mai, bán ngay hôm nay."),
    brawl:tr("Try out a line-up and earn a little XP. Losing costs nothing.","Đấu tập để thử đội hình và lấy thêm chút XP. Thua cũng không mất gì."),
    marsh:tr("The road out of town. It leads to every area you have opened.","Đường ra khỏi thị trấn, dẫn tới mọi khu vực bạn đã mở.")
  };
  let body=`<h2>${icon(id)} ${tr(n.name,placeNames[id][1])}</h2><p>${descriptions[id]}</p>`;
  const arc=chronicles[j.follow];
  // Whoever is waiting here for the player comes first and looks like the thing to do. The day's own event steps back.
  const free=tr("takes no time","không tốn buổi"), calls=[];
  if(meeting(S)?.place===id) calls.push(["saga",token(personFor(S,meeting(S).who),"52px"),`★ ${sagaGoal(S,tr).split(" · ")[0]}`,tr("Main story","Cốt truyện chính")]);
  if(j.personal?.stage===0 && arc.place===id) calls.push(["personal",token(arc.witness,"52px"),`✦ ${tr("Talk to","Gặp")} ${C(arc.witness).name}`,tr(`${C(j.follow).name}’s story`,`Chuyện của ${C(j.follow).name}`)]);
  if(S.petition && placeOf(S,S.petition)===id) calls.push(["petition",token(S.petition,"52px"),`◆ ${tr("Talk to","Gặp")} ${C(S.petition).name}`,tr("Guild quest","Nhiệm vụ hội"),tr("1 watch","tốn 1 buổi")]);
  body+=calls.map(([act,who,name,kind,cost=free,k=""],i)=>`<button class="talk caller ${i?"":"primary"}" data-act="${act}" data-k="${k}">${who}<span><b>${name}</b><small>${kind} · ${cost}</small></span></button>`).join("");
  if(n.type==="battle")body+=`<div class="opponents">${practice(S,topLevel(j)).foes.map(f=>`<span>${token(f,"64px")}${t(FOES[f].name)}</span>`).join("")}</div>`;
  if(done)body+=`<span class="tag">${tr("Done today","Đã xong hôm nay")}</span>`;
  const act = n.type === "inn" ? tr("Sleep until dawn","Nghỉ đến sáng") : n.type === "gate" ? tr("Choose a stage","Chọn màn") : id === "tavern" ? tr("See your heroes","Xem các tướng") : n.type === "battle" ? tr("Practise · 1 watch","Đấu tập · tốn 1 buổi") : ["event", "scene"].includes(n.type) ? calls.length ? tr("Look around instead · 1 watch","Dạo quanh xem có gì · tốn 1 buổi") : tr("Enter · 1 watch","Vào · tốn 1 buổi") : tr("Walk there","Đi tới");
  body += `<p>${id !== "ferry" ? `<button class="${calls.length?"":"primary"}" data-act="go" data-id="${id}" ${done && n.type !== "inn" ? "disabled" : ""}>${act}</button>` : ""}</p>`;
  if(n.type==="battle") body+=cupCard(S,topLevel(j),done,t,tr);

  return `<div class="card"><button class="shut" data-act="unsel" aria-label="${tr("Close","Đóng")}">×</button>${body}</div>`;
}
// On a phone the place is a sheet over the lower half, so the map moves up to stay in sight. Elsewhere the panel itself is brought into view.
function showPlace() {
  const place=$("#place"); if(!place) return;
  if(getComputedStyle(place).position==="fixed") $(".atlas").scrollIntoView({block:"start"});
  else if(place.getBoundingClientRect().top>innerHeight-180) place.scrollIntoView({block:"nearest"});
}
function classifieds() {
  const j = J(), b = [tr("KNIGHT seeks gentle employment that does not involve dragons. Please apply at The Leaky Tankard.","HIỆP SĨ tìm việc nhẹ nhàng, không dính tới rồng. Xin liên hệ quán Cốc Rò."), tr("WANTED: anyone who has seen a goblin named Wick. He was last seen tangled in a net.","TÌM NGƯỜI: ai thấy yêu tinh tên Wick xin báo giúp. Lần cuối có người gặp, cậu ta đang mắc trong lưới."), tr("LIBRARY NOTICE: fines from 1204 must still be paid. Please come in person and use the stairs down.","THÔNG BÁO CỦA THƯ VIỆN: tiền phạt từ năm 1204 vẫn phải nộp. Xin tới nộp trực tiếp dưới tầng hầm.")];
  if (!j.done.customs) b.push(tr("TIP: the Customs House keeps a permit, and its guards are less careful at night.","MÁCH NHỎ: Hải quan có cất một tờ giấy phép, và ban đêm lính gác lơ là hơn."));
  if (isNight()) b.push(tr("NIGHT NOTICE: the tavern is lively; the market is closed.","TIN ĐÊM: quán rượu đông vui, chợ đã đóng."));
  return b.map(x => "• " + x).join("<br>");
}
function goTown(id) {
  const j = J(), n = TOWN[id];
  if (n.type === "inn") { j.watch += j.watch % 2 === 1 ? 1 : 2; j.node = id; ui.notice = tr("You sleep until dawn. Every place in town is open again.","Bạn ngủ tới bình minh. Mọi nơi trong thị trấn đã mở cửa lại."); sfx("heal"); save(); return render(); }
  if (n.type === "gate") return goAreas();
  if (id === "tavern") { ui.screen="heroes"; return render(); }
  j.prev = j.node; j.node = id;
  if (!["event", "battle", "scene"].includes(n.type) || j.done[id]) { save(); return render(); }
  if (n.type === "battle") return startSetup({ ...practice(S,topLevel(j)), kind: "town", node: id });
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

// ---------- On the road ----------
const foeLevel=()=>J().delve.level;
function dlogPush(m) { J().delve.log.push(m); }
// On to the next stop. Fights open straight away; anything else opens by itself once the party has walked there.
function walkOn() {
  const j=J(), d=j.delve, from=d.at, next=nexts(d)[0]; if(!next || !step(d,next.id)) return;
  ui.walkedFrom=from; sfx("step");
  if(next.kind==="end" && beforeBoss(S)) { heal(beforeBoss(S)); dlogPush(tr("Fen brings warm mud before the boss. Everyone heals 15% HP.","Fen mang bùn ấm tới trước trận trùm. Cả đội hồi 15% máu.")); }
  const found=progress(S,"find"); save();
  if(found) { ui.screen="delve"; render(); return openNovel(); }
  if(next.foes) return arrive();
  ui.screen="delve"; render();
  if(reduced) return arrive();
  setTimeout(()=>{ const now=J().delve; if(ui.screen==="delve" && !dlg.open && now===d && now.open && now.at===next.id) arrive(); },900);
}
// Settles the stop the party stands on. Safe to call again after a reload: nothing is spent until a choice is made.
function arrive() {
  const j=J(), d=j.delve, n=nodeOf(d); ui.onward=false;
  if(!d.open) return walkOn();
  if(j.personal?.stage===2) return openNovel();
  if(n.foes) return startStopBattle(n);
  if(n.kind==="event") return showBoard(taleCard(previewTale(j,taleOf(j,S.told)),"tale",tr));
  if(n.kind==="rest") return openRest();
  if(n.kind==="chest") return openLoot("chest",2);
  if(n.kind==="vault") return openVault();
  if(n.kind==="captive") return S.unlocked.includes("wick") ? closeStop() : openCaptive();
}
function closeStop() { J().delve.open=false; save(); ui.screen="delve"; render(); }
function delveScreen() {
  const j=J(), d=j.delve, n=nodeOf(d), next=nexts(d)[0], from=ui.walkedFrom; ui.walkedFrom=null;
  const show=d.open ? n : next, story=[1,2,3].includes(j.personal?.stage) ? tracker(j,tr) : "";
  app.innerHTML=`<section class="road"><div class="exp-head"><h2>${j.daily?"":`<small>${stageNo(d.region)}</small> `}${placeName(d.region,tr)}</h2></div>
    ${trail(j,tr,face)}${partyStrip()}${story?`<div class="twolines">${story}</div>`:""}
    <div class="stop-card card"><h3>${stopName(show,tr)}</h3>${show.foes?`<div class="foes">${show.foes.map(k=>`<span class="foechip">${token(k,"34px")}${foeName(k,tr)}</span>`).join("")}</div>`:""}<p>${stopText(show,tr)}</p>${d.log.length?`<p class="tip" id="echo">${kw(d.log.at(-1))}</p>`:""}</div>
    <div class="result-foot"><button class="primary" data-act="visit">${d.open?tr("Go in","Vào xem"):tr("Move on","Đi tiếp")}</button><button data-act="quit">${tr("Leave the stage","Rời màn")}</button></div></section>`;
  if(from && !reduced) animateWalk(from,$(".trail"));
}
function partyStrip() {
  const j=J();
  return `<div class="party-strip">${teamOf(j).map(k=>{ const down=j.delve?.fallen.includes(k), hp=down?0:Math.round(hpOf(k)*100); return `<div class="${down?"down":hp<40?"low":""}">${face(k)}<span><b>${down?tr("Fell","Đã gục"):`${hp}%`}</b><i class="hpbar"><i style="width:${hp}%"></i></i></span></div>`; }).join("")}</div>`;
}
// Relics lying about. The reward screen does the choosing, as after a fight.
function openLoot(kind,count) {
  const j=J(), d=j.delve, options=draw(S,count,i=>hash(`${j.seed}:${kind}:${d.region}:${i}`));
  sfx("chest"); d.open=false;
  if(!options.length) { dlogPush(tr("It is empty. You already own every relic there is.","Bên trong trống trơn. Bạn đã có đủ mọi cổ vật rồi.")); save(); ui.screen="delve"; return render(); }
  j.reward={loot:kind,xp:0,options}; save(); resume();
}
const opener=()=>live().map(C).find(c=>c.opensGate)?.name ?? (J().items.includes("permit") ? tr("The damp permit","Tờ giấy phép ẩm") : null);
function openVault() {
  const who=opener();
  showBoard(`<h2>${tr("The iron door","Cánh cửa sắt")}</h2><p>${tr("Behind the bars, three relics on velvet cushions. The lock clears its throat and asks for papers.","Sau song sắt là ba món cổ vật nằm trên đệm nhung. Ổ khóa hắng giọng đòi xem giấy tờ.")}</p>
    ${who?`<button class="opt" data-act="vault">${who} ${tr("opens it","mở được cửa")}<small>${tr("Sure thing.","Chắc chắn thành công.")}</small></button>`
      :checkOption(tr("Force the door","Phá cửa"),{skill:"force",need:6,allowed:true,testers:testers(J(),"force",6)},"vault",0,tr,tr(" · if it fails, the one who tried gets hurt"," · thất bại thì người thử bị thương"))}
    <button class="opt" data-act="skipstop">${tr("Leave it","Bỏ qua")}<small>${tr("Walk on without losing anything.","Đi tiếp mà không mất gì.")}</small></button>`);
}
const REST=.5, WAKE=.2;
const drill=()=>xpFor(stageXp(J().delve.region,J().delve.tier)*.12);
const named=(pair,who)=>tr(...pair).replaceAll("{who}",C(who).name);
// What the player gets for it, in plain numbers.
function fireGain({trade,who}) {
  const pct=x=>Math.round(x*100), name=C(who).name, all=tr(`Everyone heals ${pct(LIGHT)}%.`,`Cả đội hồi ${pct(LIGHT)}% máu.`);
  return ({
    Brandisher:tr(`The others heal ${pct(GUARD)}%. ${name} heals nothing.`,`Những người khác hồi ${pct(GUARD)}% máu. ${name} không hồi.`),
    Flailer:tr(`Only ${name} gains ${HARD*drill()} XP, and nobody heals.`,`Chỉ ${name} nhận ${HARD*drill()} XP, không ai được hồi máu.`),
    Poker:tr(`The next foes start with ${pct(1-SNARE)}% less HP. Everyone heals ${pct(NIBBLE)}%.`,`Kẻ địch ở trận sau bị giảm ${pct(1-SNARE)}% máu. Cả đội hồi ${pct(NIBBLE)}% máu.`),
    Muddler:all+" "+tr("Your party moves sooner in the next fight.","Trận tới phe mình được ra tay sớm hơn."),
    Plinker:all+" "+tr("Everyone starts the next fight with 25 ultimate gauge.","Trận sau cả đội có sẵn 25 điểm tuyệt chiêu."),
    Skulker:all+" "+tr("Day does not turn into night.","Trời vẫn chưa đổi buổi."),
    Galloper:all+" "+tr("All of you grow closer.","Cả đội thân nhau hơn.")
  })[trade];
}
function openRest() {
  const d=J().delve, fall=d.fallen;
  const mix=hash(`${J().seed}:fire:${d.region}:${S.journeys}`), ideas=fireIdeas(J()), talker=ideas[mix%(ideas.length||1)];
  showBoard(`<section class="fireside"><h2>${tr("Rest stop","Trạm nghỉ")} <small class="dim">${tr("Time for one thing","Chỉ kịp làm một việc")}</small></h2><div class="hearth" aria-hidden="true">${live().map((k,i)=>`<span class="seat s${i} ${talker?.who===k?"talks":""}">${token(k)}<b>${Math.round(hpOf(k)*100)}%</b></span>`).join("")}<i class="flame"></i></div>
    ${talker?`<blockquote><b>${C(talker.who).name}</b> “${tr(...CAMPFIRE[talker.trade].say)}”</blockquote>`:`<p>${tr(...FIRESIDES[(mix>>>4)%FIRESIDES.length])}</p>`}${upNext(J().delve)}
    <button class="opt" data-act="rest" data-k="sleep"><i>♥</i><b>${tr("Sleep by the fire","Ngủ bên đống lửa")}</b><small>${tr("Everyone heals 50%.","Cả đội hồi 50% máu.")}</small></button>
    <button class="opt" data-act="rest" data-k="train"><i>▲</i><b>${tr("Train","Tập luyện")}</b><small>${tr(`Everyone gains ${drill()} XP, but nobody heals.`,`Cả đội nhận ${drill()} XP nhưng không được hồi máu.`)}</small></button>
    ${ideas.map(x=>`<button class="opt fire-idea" data-act="rest" data-k="${x.trade}">${token(x.who,"44px")}<span>${named(CAMPFIRE[x.trade].name,x.who)}<small>${fireGain(x)}</small></span></button>`).join("")}
    ${fall.map(f=>`<button class="opt" data-act="restore" data-k="${f}"><i>☀</i><b>${tr("Wake","Gọi dậy")} ${C(f).name}</b><small>${tr("They get up with half HP and the others heal 20%.","Tướng này đứng dậy với nửa máu, những người khác hồi 20%.")}</small></button>`).join("")}
    </section>`);
}
function endRest(line,time=true) { const j=J(); if(time) j.watch++; j.delve.open=false; dlogPush(line); dlg.close(); save(); walkOn(); }
function openCaptive() {
  dlgbody.innerHTML = `<h2>${tr("A captive","Có người mắc lưới")}</h2><p>${tr("A frog net, a muffled voice and a polite note: “Please do not leave me.” A goblin named Wick is tangled inside. Two frogs guard the knot.","Một tấm lưới ếch, một giọng nói nghẹt và mẩu giấy lịch sự: “Xin đừng bỏ tôi lại.” Yêu tinh Wick mắc kẹt bên trong. Hai con ếch đứng gác bên cạnh.")}</p>
  ${checkOption(tr("Slip the net loose quietly","Lặng lẽ gỡ lưới"),{skill:"nimble",need:6,allowed:true,testers:testers(J(),"nimble",6)},"rescue",0,tr,tr(" · if it fails, the captors wake"," · thất bại thì bọn ếch tỉnh dậy"))}
  <button class="opt" data-act="rescue" data-how="fight">${tr("Fight the captors","Đánh bọn canh giữ")}<small>${tr("This is one more battle before the boss.","Bạn phải đánh thêm một trận trước khi gặp trùm.")}</small></button>`; dlg.showModal();
}
function freeWick() {
  if(!S.unlocked.includes("wick")) S.unlocked.push("wick");
  sfx("level"); dlogPush(tr("Wick is free! From now on he is one of your heroes.","Wick được tự do rồi! Từ giờ cậu ấy là tướng của bạn."));
}

// ---------- Battle setup ----------
// Everyone goes to the place their style likes, or the nearest free one.
function lineUp(keys, level = lvl, hp = () => 1) {
  const j = J(), used = new Set();
  return keys.map(k => { const si = j.styles[k] ?? 0, s = C(k).styles[si]; let [c, r] = s.home; for (let t = 0; t < 12 && used.has(c + "," + r); t++) { r = (r + 1) % 3; if (t % 3 === 2) c = (c + 1) % 3; } used.add(c + "," + r);
    return { key: k, col: c, row: r, styleIndex: si, level: level(k), branch: level(k)>=10 ? S.advances?.[k] : undefined, hpPct: hp(k) }; });
}
function startSetup(b) {
  ui.notice=""; const j = J(), party = lineUp(live(), lvl, b.kind === "delve" ? hpOf : undefined);
  ui.battle = j.encounter = { ...b, party, sel: null, lethal: b.kind === "delve" }; ui.told = null; ui.screen = "setup"; save(); render();
  if(b.kind==="delve" && !reduced) encounterIntro($("#stagebox"),b,tr);
}
function startStopBattle(n) {
  const d=J().delve, chief=n.kind==="end" && !!n.elite;
  startSetup({ foes:[...n.foes], lvl:d.level, might:d.might, kind:"delve", at:n.id, ...(chief?{chief:true}:{}), ...(n.trait?{trait:n.trait}:{}), ...(lawOf(d.region,d.tier)&&!J().daily?{law:lawOf(d.region,d.tier)}:{}), headStart:{0:0,1:0}, start:"A normal start." });
}
function curSetup(party = ui.battle.party, b = ui.battle) { const s = buildSetup(party, b.foes, { lvl: b.lvl, might: b.might, chief: b.chief, relics: J().relics, trait: b.trait, law: b.law, foeHp: (J().daily ? 1.2 : 1) * (b.kind === "delve" ? J().snare ?? 1 : 1) * (b.foeHp ?? 1) });
  for (const u of s.units) if (u.side) u.name = t(u.name);
  return s; }
// Rehearses the boss of a stage with other heroes in the team, then shows who would help. A closed sheet stops the work.
function bossTrial(id,tier) {
  const j=J(), team=teamOf(j), varied=!!REGIONS[id].invited, level=k=>team.includes(k)?lvl(k):joinLevel(j,k);
  const guests=Array.from({length:varied?5:1},(_,n)=>bossOf(id,tier,i=>i*5+id.length+n*3));
  const play=(keys,runs)=>{ let n=0; const party=lineUp(keys,level), fight=b=>({foes:b.foes,lvl:stageLevel(id,tier),might:mightOf(id,tier),kind:"delve",lethal:true,node:"scout:"+id,chief:!!b.elite,trait:b.trait,law:lawOf(id,tier),party}); return rehearse(()=>curSetup(party,fight(guests[n++%guests.length])),battleOpts(fight(guests[0])),runs); };
  return {team,varied,level,guests,play};
}
async function openScout(id,tier) {
  const {team,varied,level,guests,play}=bossTrial(id,tier), pool=HEROES.filter(k=>S.unlocked.includes(k)), run=ui.scouting={};
  const show=found=>showBoard(scoutSheet({id,open:stageOpen(S,id,tier),team,boss:guests[0].foes,varied,found,law:lawOf(id,tier),branch:k=>level(k)>=10?S.advances?.[k]:undefined},tr));
  show(null); const alive=()=>ui.scouting===run && dlg.open && !!$("#dlg .scout"), pause=()=>new Promise(r=>setTimeout(r,0));
  await new Promise(r=>setTimeout(r,60)); if(!alive()) return;
  const found=await scout({team,pool,play,pause,alive}); if(found && alive()) show(found);
}
// The guild board: everyone to recruit, and who among them would help most at the next stage. That part arrives when it is ready.
function openBoard(group) {
  ui.group=group; const next=nextStage(S), left=Object.keys(STORIES).filter(k=>!S.unlocked.includes(k));
  if(!next || !left.length) return showBoard(board(S,group,tr));
  const key=JSON.stringify([next.id,next.tier,left.length,teamOf(J()).map(k=>[k,lvl(k)]),J().relics]), fit=ui.fit?.key===key?ui.fit:ui.fit={key,stage:next.id};
  showBoard(board(S,group,tr,fit)); const tab=$('.guilds [aria-pressed="true"]'); tab?.parentElement.scrollTo({left:tab.offsetLeft-60});
  if(!fit.found && !fit.busy) findRecruits(fit,next,left).catch(console.error);
}
async function findRecruits(fit,{id,tier},pool) {
  fit.busy=true; const {team,play}=bossTrial(id,tier), alive=()=>ui.fit===fit && dlg.open && !!$("#dlg #fit"), pause=()=>new Promise(r=>setTimeout(r,0));
  await new Promise(r=>setTimeout(r,60));
  const found=alive() && await scout({team,pool,play,pause,alive}); fit.busy=false; if(!found) return;
  fit.found=found; if(alive()) $("#fit").innerHTML=fitRow(S,fit,tr);
}
const miniFoe=u=>`<span class="foechip">${token(u.key,"30px")}${u.name}</span>`;
// How this line-up does against these foes, and whether the last change helped.
function rehearsal(b) {
  const key=JSON.stringify([b.party.map(p=>[p.key,p.col,p.row,p.styleIndex,p.level,p.hpPct]),b.foes,b.node??J().delve?.at,J().watch,J().relics]), fight=JSON.stringify([b.foes,b.node??J().delve?.at,J().watch,J().relics]);
  if(ui.tried?.key!==key) { const now=rehearse(curSetup,battleOpts(b)); ui.tried={key,fight,now,step:shift(now,ui.tried?.fight===fight?ui.tried.now:null)}; }
  const {now,step}=ui.tried, m=mood(now);
  return `<div class="rehearsal m${m}" role="status"><b>${[tr("Looks safe","Khá an toàn"),tr("Looks good","Có lợi thế"),tr("Could go either way","Năm ăn năm thua"),tr("Dangerous","Rất nguy hiểm")][m]}${step?` <em class="${step>0?"up":"down"}">${step>0?"▲":"▼"}<span class="full"> ${step>0?tr("better","tốt hơn"):tr("worse","kém hơn")}</span></em>`:""}</b>
    <i style="--win:${now.wins/now.runs*100}%"></i><small>${tr(`Wins ${now.wins} of ${now.runs} rehearsals`,`Diễn tập ${now.runs} lần, thắng ${now.wins}`)}</small>${m>1 && !(ui.coached?.key===key && !ui.coached.was)?`<button class="coach" data-act="coach">💡 ${tr("Get a tip","Xin gợi ý")}</button>`:""}</div>`;
}
function setup() {
  const b = ui.battle, odds = rehearsal(b), j = J(), s = curSetup(), tg = firstTargets(s), sel = b.sel ? s.units.find(u => u.id === b.sel) : null;
  const rng2 = sel ? rangeTiles(s, sel) : new Set(), drop = new Set();
  if (sel) for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) if (!s.units.some(u => u.col === c && u.row === r)) drop.add(c + "," + r);
  const night = isNight() || b.dark, aims = foeAims(s), danger = threats(s, aims), advice = standAdvice(s, aims, tr);
  for (const u of s.units) if (danger[u.id]) u.threat = { n: danger[u.id].now.length + danger[u.id].soon.length, hot: danger[u.id].now.length > 0 };
  const cards = s.units.filter(u => u.side === 0).map((u, i) => { const p = b.party[i], c = C(p.key), st = c.styles[p.styleIndex], aim = tg[u.id], low = u.hp < u.maxHp / 2;
    return `<div class="card fighter ${b.sel === u.id ? "selc" : ""}" data-act="unit" data-id="${u.id}">
    <div class="who">${token(p.key,"44px",p.branch)}<div><b>${c.name}</b><small>${CLASSES[c.cls].glyph} ${label(c.cls)} · ${tr("Lv","Cấp")} ${p.level}${u.branch?` · ♛ ${tr(...u.branch.name)}`:""}</small>${forteTag(p.key,tr)}</div><span class="hp ${low?"low":""}">${u.hp}/${u.maxHp}<i style="--hp:${u.hp/u.maxHp*100}%"></i></span></div>
    <div class="stylebtns">${c.styles.map((x, k) => `<button class="${k === p.styleIndex ? "on" : ""}" aria-pressed="${k === p.styleIndex}" data-act="style" data-k="${p.key}" data-i="${k}">${x.name}</button>`).join("")}</div>
    <p class="aim">🎯 ${aim ? `${tr("Will hit","Sẽ đánh")} <b>${aim.name}</b> (${t(aim.why)})` : tr("No foe is in reach yet, so they will walk up first","Chưa với tới ai nên sẽ tiến lên trước")}</p>
    ${threatLine(danger[u.id], tr)}
    <details><summary data-act="peek" data-id="${u.id}">${tr("Moves","Xem chiêu thức")}</summary>
    ${forteCard(p.key,tr)}<p class="tip">${kw(t(st.note))} ${tr("Picks targets by","Chọn mục tiêu theo")}: ${st.prio.map(k=>tr(k,WORDS[k]??k)).join(" → ")}.</p>
    <p class="tip"><b>${c.attack.name}</b>: ${tr(describeShape(c.attack),reachVI(c.attack))}.</p>
    <p class="tip"><b>${c.skill.name}</b> (${kw("[[Cooldown]]")} ${c.skill.cd}): ${kw(tr(c.skill.text[st.variant],c.skill.vi[st.variant==="a"?0:1]))}</p>
    <p class="tip"><b>${c.ult.name}</b> (${kw("[[Ultimate]]")}, ${kw("[[Gauge]]")} ${Math.round(u.gauge)}/100): ${kw(tr(c.ult.text,c.ult.vi))}</p>
    ${u.branch?`<p class="tip">♛ ${tr(...u.branch.text)}</p>`:""}<button class="small tryult" data-act="tryult" data-k="${p.key}">▷ ${tr("Preview ultimate","Xem tuyệt chiêu")}</button></details></div>`; }).join("");
  // On a phone the full cards start below the fold, so the one choice that matters for each fighter also sits right under the field.
  const quick = s.units.filter(u => u.side === 0).map((u, i) => { const p = b.party[i], st = C(p.key).styles[p.styleIndex], aim = tg[u.id];
    return `<button class="${b.sel===u.id?"selc":""}" data-act="swapstyle" data-k="${p.key}" aria-label="${C(p.key).name}: ${st.name}. ${tr("Change style","Đổi lối đánh")}">${token(p.key,"34px",p.branch)}<b>⇄ ${st.name}</b><small>${aim ? `🎯 ${aim.name}` : tr("walks up first","tiến lên trước")}</small></button>`; }).join("");
  const coached = !sel && ui.coached?.line && ui.coached.key===ui.tried?.key ? ui.coached : null, told = !sel && !coached && b.party.find(p => p.key === ui.told), hint = told && C(told.key).styles[told.styleIndex];
  const foes = s.units.filter(u => u.side === 1).map(miniFoe).join(""), habits = habitLine(S,b.party,tr), tricks = foeSkills(s.units,tr,kw,token);
  const head = b.cup >= 0 ? `🏆 ${teamName(b.cup,tr)}` : b.kind === "town" ? t(FORMATIONS[TOWN[b.node].battle].name) : `${stageNo(j.delve.region)} · ${nodeOf(j.delve).kind==="end" ? tr("Boss fight","Đấu trùm") : nodeOf(j.delve).id==="one" ? tr("Fight 1 of 2","Trận thường 1/2") : nodeOf(j.delve).id==="two" ? tr("Fight 2 of 2","Trận thường 2/2") : tr("Extra fight","Trận thêm")}`;
  const start = b.kind === "delve" && b.start && b.start !== "A normal start." ? t(b.start) : "";
  app.innerHTML = `<section class="muster"><h2>${head} <small class="dim">${b.cup>=0 ? tr(`Match ${b.cup+1} of 10`,`Trận ${b.cup+1}/10`) : `${tr("Foes level","Địch cấp")} ${b.lvl}`}</small></h2>${b.kind==="delve"?trail(j,tr,face):""}
  <div class="foes">${foes}</div>
  ${LAWS[b.law]?`<details class="heads law" ${ui.peek?.has("law")?"open":""}><summary data-act="peek" data-id="law"><b class="law-name">${LAWS[b.law].mark} ${tr("Law here","Luật ở đây")}: ${tr(...LAWS[b.law].name)}</b></summary>${kw(tr(...LAWS[b.law].text))}</details>`:""}
  ${MARKS[b.trait]?`<p class="heads trait"><b class="trait-name">${MARKS[b.trait].mark} ${tr(...MARKS[b.trait].name)}</b> ${kw(tr(...MARKS[b.trait].text))}</p>`:""}
  ${[start, b.cup>=0 && houseRule(b.cup,tr), (isNight() || edict(j.daily)==="fog") && tr("Night: skills hit 30% less often.","Ban đêm: kỹ năng dễ trượt hơn 30%."), j.daily && edictText(j.daily)].filter(Boolean).map(x=>`<p class="heads">${x}</p>`).join("")}
  <div class="setup-field">${advice?`<p class="heads hot">⚠ ${advice}</p>`:""}${stageHtml(s.units, { tiles: tilesSvg(new Set(), drop, rng2) + aimsSvg(s.units, aims) })}
  <p class="howto-line ${coached?"now coached":sel||hint?"now":""}" ${coached?`role="status"`:""}>${coached ? `<span>💡 ${coached.line}</span>${coached.was?` <button class="small" data-act="uncoach">${tr("Undo","Để như cũ")}</button>`:""}` : sel ? tr(`Tap a gold tile to move ${sel.name}, or a friend to swap. Blue tiles are within reach.`,`Chạm ô vàng để dời ${sel.name}, hoặc chạm đồng đội để đổi chỗ. Ô xanh là tầm đánh.`) : hint ? `<b>${C(told.key).name} · ${hint.name}:</b> ${kw(t(hint.note))}` : tr("Tap a hero to move them.","Chạm nhân vật để dời chỗ.")+` <span class="aim-tip">${tr("Red lines show who each foe is after.","Đường đỏ cho biết địch đang nhắm vào ai.")}</span> <span class="quick-tip">${tr("⇄ changes how they fight.","Nút ⇄ đổi lối đánh.")}</span>`}</p></div>
  <div class="quick-styles" role="group" aria-label="${tr("Fighting styles","Lối đánh")}">${quick}</div>
  ${bossCard(s.units,tr,kw)}${tricks?`<details class="foeplan" ${ui.peek?.has("foes")?"open":""}><summary data-act="peek" data-id="foes">${tr("What the foes can do","Địch có chiêu gì?")}</summary>${tricks}<p class="tip">${tr("The violet bar under a foe fills up as its skill gets ready, then shows a “!”. A Silenced foe cannot use it.","Khi vạch tím dưới chân địch đầy và hiện dấu “!”, nó sắp tung chiêu. Địch đang bị Câm lặng thì không tung chiêu được.")}</p></details>`:""}${habits?`<p class="heads habits">${habits}</p>`:""}<div class="cards">${cards}</div>
  <div class="fightbar">${odds}${b.kind === "town" ? `<button data-act="cancelsetup">${tr("Back","Quay lại")}</button>` : `<button data-act="quit">${tr("Leave","Rời màn")}</button>`}<button class="primary" data-act="fight">${tr("Fight!","Khai chiến!")}</button></div></section>`;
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
hooks(() => { if (replay && ["battle","demo"].includes(ui.screen)) { replay.paused = true; } }, () => { if (replay) replay.paused = !!replay.userPause; });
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
  const j=J(), keys=b.party.map(p=>p.key), out=b.kind==="delve";
  const opts = { seed: hash([j.seed,b.node ?? j.delve.region+j.delve.at,out?S.journeys:j.watch].join(":")), night: isNight() || !!b.dark || edict(j.daily)==="fog", lethal: b.lethal, relics: j.relics, stand: standOf(S), habits: habitsIn(S,keys), gifts: giftsOf(S,keys) };
  const mine=(b.headStart?.[0]||0)+(j.charge||0)+(helps(S,"winding")?10:0), theirs=(b.headStart?.[1]||0)+(edict(j.daily)==="rush"?20:0);
  opts.headStart={0:mine,1:theirs};
  opts.prep=(j.prep||0)+(edict(j.daily)==="festival"?25:0);
  return opts;
}
function battleScreen() {
  const b = ui.battle, s = curSetup(), set = S.settings;
  app.innerHTML = `${stageHtml(s.units, { tiles: tilesSvg() })}${crewHtml(s.units,tr)}
  ${J().relics.length?`<div class="relicbar" aria-label="${tr("Relics","Cổ vật")}">${J().relics.map(r=>`<span data-relic="${r}" title="${t(RELICS[r].name)}">${relicArt(r,"44px")}<small>${t(RELICS[r].name)}</small></span>`).join("")}</div>`:""}
  <div class="statusbar controls"><span class="tag">${tr("Speed","Tốc độ")}</span><button class="small" data-act="spd" aria-pressed="${set.speed!==2}" data-v="1">1×</button><button class="small" data-act="spd" aria-pressed="${set.speed===2}" data-v="2">2×</button><button class="small" data-act="pause">⏸ ${tr("Pause","Tạm dừng")}</button><button class="small" data-act="stopb">${tr("Skip battle","Xem kết quả luôn")}</button>
  ${LAWS[b.law]?`<span class="law-chip">${LAWS[b.law].mark} ${tr(...LAWS[b.law].name)}</span>`:""}<span class="tip" id="tick"></span></div><details class="viewing"><summary>⚙ ${tr("Viewing options","Cách xem trận")}</summary><div class="statusbar">${presentationSettings(set)}</div></details>
  <div class="log card" id="log" aria-live="polite"></div><div id="after"></div>`;
  fitStage($("#stagebox")); if(innerHeight<500) $("#stagebox").scrollIntoView({block:"nearest"});
  const opts = battleOpts(b);
  const res = simulate(s, opts); b.res = res;
  replay = new Replay(app); replay.settings = S.settings; replay.reduced = reduced; replay.speed = S.settings.speed || 1;
  const log = $("#log");
  const KW = { Stunned: "Stun", Slowed: "Slow", Silenced: "Silence", Rooted: "Root", Marked: "Mark", Weakened: "Weaken", Hasted: "Haste", Warded: "Ward", Empowered: "Empower", Soothed: "Soothe", Poisoned: "Poison", Doomed: "Doom", Veiled: "Veil" };
  const logHtml = l => S.settings.lang==="vi" ? kw(translateLog(l)) : kw(l.replace(/\b(Stunned|Slowed|Silenced|Rooted|Marked|Weakened|Hasted|Warded|Empowered|Soothed|Poisoned|Doomed|Veiled)\b/g, m => `[[${KW[m]}]]`));
  replay.play(res.frames, s.units, { onFrame: fr => {
    if(!reduced && replay.speed && fr.hurt.length) {
      const heavy=fr.kind==="ult";
      $("#stagebox").animate([{translate:"0"},{translate:heavy?"-7px 4px":"-2px 1px"},{translate:heavy?"5px -3px":"2px -1px"},{translate:"0"}],heavy?230:120);
    }
    fr.log.forEach(l => { const p = document.createElement("p"); p.innerHTML = logHtml(l); log.appendChild(p); log.scrollTop = log.scrollHeight; }); const t = $("#tick"); if (t) t.textContent = tr(`tick ${fr.tick}`,`Thời gian: ${fr.tick}`); } })
    // The result is already decided, so a fault in the drawing must never leave the player stuck.
    .catch(e => console.error(e)).then(() => { if (!replay.cancel) finishBattle(res); });
}
// A hero on show: a short fight that costs nothing, teaches nothing and leaves no trace. Whoever it was opened from gets the player back.
function openDemo(k,i) {
  const offer=!!dlg.querySelector(".offer"); if(!CHARACTERS[k] || J().delve || J().encounter) return;
  dlg.close(); ui.demo={k,offer,path:["0","1"].includes(i) && canAdvance(S,k)?Number(i):undefined,back:ui.screen,y:scrollY}; ui.screen="demo"; render();
}
function closeDemo(join) {
  const {k,offer,path,back,y}=ui.demo; if(replay) replay.cancel=true; ui.demo=null; ui.screen=back; render(); window.scrollTo(0,y);
  if(join) return path===undefined ? pickHero(k) : ascend(k,path);
  if(path!==undefined) return showBoard(crossing(k));
  offer && offerOf(S) ? showBoard(offerSheet(S,k,tr)) : openHero(k);
}
function demoScreen() {
  const {k,offer,path}=ui.demo, way=path===undefined?null:branchOf(k,C(k).cls,path), c=C(k), j=J(), own=x=>S.unlocked.includes(x), level=teamOf(j).includes(k)?lvl(k):joinLevel(j,k), style=own(k)?j.styles[k]??0:0;
  const show=ui.demo.show??=demo({key:k,level,style,branch:way?path:level>=10?S.advances?.[k]:undefined,calling:!!way,mates:teamOf(j).filter(x=>x!==k).map(x=>({key:x,level,style:j.styles[x]??0,branch:level>=10?S.advances?.[x]:undefined}))});
  const f=forteOf(k), parts=[...way?[["calling",tr("Calling","Nhánh"),tr(...way.name),tr(...way.text)]]:[],["skill",tr("Skill","Kỹ năng"),c.skill.name,tr(c.skill.text[c.styles[style].variant],c.skill.vi[style])],["forte",tr("Specialty","Sở trường"),tr(...f.name),tr(...f.text)],["ult",tr("Ultimate","Tuyệt chiêu"),c.ult.name,tr(c.ult.text,c.ult.vi)]].filter(([what])=>what==="calling" || show.kinds.includes(what));
  app.innerHTML=`<section class="demo"><h2>${c.name} <small class="dim">${tr("Just a demonstration","Chỉ là đánh thử")}</small></h2>${stageHtml(show.units,{tiles:tilesSvg()})}
    <div class="demo-parts">${parts.map(([what,word,name,text],i)=>`<p data-what="${what}" style="--n:${i+1}" class="${i?"":"on"}"><b><small>${word}</small> ${name}</b><span>${kw(text)}</span></p>`).join("")}</div>
    <div class="result-foot"><div>${offer&&offerOf(S)?`<button class="primary" data-act="demojoin">${tr(`Welcome ${c.name}`,`Mời ${c.name}`)}</button>`:way?`<button class="primary" data-act="demojoin">${tr(`Choose ${way.name[0]}`,`Chọn ${way.name[1]}`)}</button>`:""}<button data-act="demoagain">↻ ${tr("Again","Xem lại")}</button><button data-act="demoback">${tr("Back","Quay lại")}</button></div></div></section>`;
  fitStage($("#stagebox")); if(replay) replay.cancel=true;
  const mine=replay=new Replay(app); Object.assign(mine,{settings:{...S.settings,mopup:false},reduced,speed:S.settings.speed||1});
  mine.play(show.frames,show.units,{onFrame:fr=>{ const did=shown(fr), what=way && called(fr) || did; if(!what) return; document.querySelectorAll(".demo-parts p").forEach(p=>{ const on=p.dataset.what===what; if(!document.querySelector(`.demo-parts [data-what="${what}"]`)) return; p.classList.toggle("on",on); if(on || p.dataset.what===did) p.classList.add("seen"); }); }}).catch(e=>console.error(e));
}
const crossing=k=>crossroads(k,tr,S.oldAdvances?.[k]!==undefined,!J().delve && !J().encounter);
function ascend(k,i) {
  if(!canAdvance(S,k) || ![0,1].includes(i)) return;
  (S.advances??={})[k]=i;
  save(); render(); showBoard(ascended(k,i,tr)); sfx("ascend"); if(!reduced) confetti(dlgbody);
}
function pickHero(k) {
  if(!chooseHero(S,k)) return;
  save(); render(); showBoard(joinedSheet(S,k,tr)); sfx("ascend"); if(!reduced) confetti(dlgbody);
}
function finishBattle(res) {
  const b=ui.battle, j=J(), won=res.result==="victory", out=b.kind==="delve"; let html="";
  // A lost fight is replayed with one thing changed at a time, so the report can name what would have helped.
  const taught=won ? "" : lessonLine(lesson(curSetup,b.party,battleOpts(b)),{name:k=>C(k).name,style:(k,i)=>C(k).styles[i].name},tr);
  const why=recap(curSetup(),res,{taught,foeLevel:b.cup>=0 ? CUP[b.cup].level : b.lvl,partyLevel:topLevel(j),night:isNight() || !!b.dark},tr);
  delete j.encounter; delete j.charge; delete j.prep; if(out) delete j.snare;
  if(won ? !replay?.speed : true) sfx(won?"win":"lose");
  if(out) {
    const d=j.delve, node=nodeOf(d);
    b.party.forEach((p,i)=>{ const u=res.units[i]; if(u.alive) j.hp[p.key]=Math.max(.05,u.hp/u.maxHp); else if(!d.fallen.includes(p.key)) d.fallen.push(p.key); });
    if(!won) return finishStage(false,{foes:b.foes,why});
    d.open=false; j.kills=(j.kills||0)+b.foes.length;
    // Whoever fell still learns from the stage; they just sit out the rest of it.
    const xp=xpFor(fightXp(d.region,d.tier,b.captors?"extra":node.id)); d.earned=(d.earned??0)+xp; learn(Object.fromEntries(teamOf(j).map(k=>[k,xp])));
    const closer=shareWin(S,live()), fresh=recordBeasts(S,b.foes), quest=deed("kill"); if(quest) dlogPush(quest);
    d.closer=[...d.closer??[],...closer]; d.fresh=[...new Set([...d.fresh??[],...fresh])];
    if(node.kind==="end") {
      const news=deed("boss"); if(news) ui.notice=news;
      const first=!j.daily && !cleared(S,d.region,d.tier) && areaOf(d.region).final===d.region;
      const options=first ? draw(S,3,i=>hash([j.seed,"boss",d.region,d.tier,i].join(":"))) : [];
      if(options.length) { j.reward={loot:"boss",xp:0,options,last:true,foes:b.foes}; save(); return resume(); }
      return finishStage(true,{foes:b.foes});
    }
    if(b.captors) { freeWick(); save(); return walkOn(); }
    if(afterFight(S)) heal(afterFight(S));
    j.reward={xp,felled:[],drill:Math.max(5,Math.round(xp*.4)),options:[],why,closer,fresh,fallen:b.party.filter(p=>d.fallen.includes(p.key)).map(p=>p.key)};
    j.reward.camp=campIdea(S,hash([j.seed,"camp",S.journeys,j.kills].join(":")));
    save(); return resume();
  }
  j.done[b.node]=won || j.done[b.node];
  if(won) {
    const xp=b.xp ?? Math.round(20+b.foes.length*8), team=teamOf(j), gain=Object.fromEntries(team.map(k=>[k,b.cup>=0 ? xp : arenaXp(j.xp[k],xp,arenaLevel(S))])), before=team.map(lvl);
    team.forEach(k=>(j.xp[k]=(j.xp[k]??0)+gain[k])); if(team.some((k,i)=>lvl(k)>before[i])) setTimeout(()=>sfx("level"),1500);
    const closer=shareWin(S,team), fresh=recordBeasts(S,b.foes), quest=deed("brawl"), most=Math.max(...Object.values(gain));
    const cup=b.cup>=0 ? cupResult(b.cup,winMatch(S,b.cup,hash(j.seed+":cup:"+b.cup)),t,tr) : "";
    j.watch++;
    html=triumph(S,team,gain,tr("Victory!","Chiến thắng!"),most ? cup ? `+${most} XP` : `+${most} XP · ${tr(`The Arena teaches up to level ${arenaLevel(S)}.`,`Đấu trường dạy được tới cấp ${arenaLevel(S)}.`)}` : tr(`There is nothing left to learn here past level ${arenaLevel(S)}. The stages teach more.`,`Từ cấp ${arenaLevel(S)} ở đây không còn gì để học. Muốn lên cấp nữa, bạn hãy đi vượt màn.`),tr)+cup+newPages(fresh,tr)+bondNews(S,closer,tr)+(quest?`<p class="goal">${quest}</p>`:"");
  } else {
    j.node=j.prev;
    html=`<div class="card"><h3>${res.result==="defeat"?tr("Beaten this time","Lần này thua rồi"):tr("A Standoff","Bất phân thắng bại")}</h3><p>${res.result==="defeat"?tr("The party limps off the field, embarrassed but in one piece.","Cả đội tập tễnh rời sân, xấu hổ nhưng còn nguyên vẹn."):kw(tr("Time ran out ([[Standoff]]). Both sides give up and wander off.","Đã hết giờ ([[Standoff]]), hai bên bỏ cuộc rồi ai về nhà nấy."))}</p></div>`;
  }
  $(".statusbar").hidden=true;
  $("#after").innerHTML=`${html}${whyBox(why,won?tr("How it went","Trận vừa rồi"):tr("Why it was lost","Vì sao chưa thắng"))}<div class="result-foot"><button class="primary" data-act="afterbattle">${tr("Continue","Tiếp tục")}</button></div>`; save(); $("#after").scrollIntoView({block:"nearest"});
}

// ---------- End ----------
function endScreen() {
  const j=J(), o=j.over, at=ORDER.indexOf(o.id), next=o.win && !o.daily && ORDER[at+1] && stageOpen(S,ORDER[at+1],o.tier) ? ORDER[at+1] : null;
  const card=(mark,title,text,act,button)=>`<div class="finale"><h3>${mark} ${title}</h3>${text?`<p class="tip">${text}</p>`:""}<button class="primary" data-act="${act}">${button}</button></div>`;
  const extra=[
    ...(o.given??[]).map(k=>`<p class="goal">✦ ${tr("A gift arrived","Bạn nhận được quà")}: ${relicArt(k,"40px")} <b>${t(RELICS[k].name)}</b></p>`),
    j.personal?.stage===4 ? card("✦",tr(...chronicles[j.follow].title),"","personal",tr("Read the ending","Đọc kết cục")) : "",
    saga(S).step===3 ? card("★",`${tr("Main story","Cốt truyện chính")} · ${tr(...sagaChapter(S).title)}`,"","saga",tr("Decide what happens next","Quyết định chuyện tiếp theo")) : "",
    o.win && !o.daily ? errandLetter(S,tr) : "", bondNews(S,o.closer,tr), newPages(o.fresh,tr),
    o.why ? whyBox(o.why,tr("What went wrong","Vì sao thua")) : "", o.win ? "" : fallCard(S,tr)
  ].join("");
  // A new hero is the biggest prize there is, so nothing else is the main button until one is chosen.
  const join=o.offered && offerOf(S), faces=join?`<button class="primary join" data-act="offer"><span class="faces">${join.keys.map(k=>token(k,"54px")).join("")}</span><span>${tr("Choose a new hero","Chọn tướng mới")}<small>${tr("One of these three joins you.","Một trong ba người này sẽ theo bạn.")}</small></span></button>`:"";
  const onward=next?`<button class="${join?"":"primary"}" data-act="nextstage" data-k="${next}">${tr("Next stage","Màn tiếp theo")} · ${stageNo(next)}</button>`:"";
  const again=`<button class="${o.win?"":"primary"}" data-act="again">${tr("Play again","Đánh lại")}</button>`;
  app.innerHTML=stageResult(S,tr,{next,extra,foot:`${join?faces:onward}<div>${join?onward:o.daily&&o.win?"":again}${o.win?"":`<button data-act="scout" data-k="${o.id}">${tr("Change the team","Đổi đội hình")}</button>`}<button class="${o.win&&!next&&!join?"primary":""}" data-act="areas">${tr("All stages","Chọn màn")}</button></div>`});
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
  if(J().encounter || !talkOf(pair) || !teamOf(J()).includes(pair.split("+")[0]) || !teamOf(J()).includes(pair.split("+")[1])) return;
  ui.dialogue={bond:pair,line};
  showBoard(bondScene(S,pair,line,tr));
  typeOut();
}
// The banner takes you to whatever the story needs next.
function followSaga() {
  const j=J(), s=saga(S), m=meeting(S);
  if(s.step===3) return openSaga();
  if(j.over || j.delve) return;
  if(ui.screen!=="town") { ui.screen="town"; render(); }
  if(m) { if(j.node!==m.place) { j.prev=j.node; j.node=m.place; } ui.sel=m.place; save(); render(); return openSaga(); }
  if(sagaChapter(S) && s.step===2) return goAreas(sagaChapter(S).region);
  // Chapter III asks for witnesses, who come from the guild. After the story the ledger takes over.
  if(!sagaChapter(S)) return showBoard(ledgerPage(S,tr));
  openBoard(ui.group??0);
}
function finishTale(result,tale) {
  if(!result) return;
  sfx(result.check && !result.check.ok ? "lose" : result.got.some(g=>g[0]==="relic"||g[0]==="clip") ? "chest" : "page");
  save(); showBoard(taleResult(tale,result,tr)); tumble(dlgbody,reduced);
}

function openNovel(id=J().follow,stage=J().personal.stage,choice=J().personal.choice,line=0) {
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
  if(!["enterstage","ascend","fight","go"].includes(a)) sfx(["nextline","prevline","board","story","sidequest","hero","shelf","offer","book","personal","beasts","errandend"].includes(a)?"page":"tap");
  if (ui.screen === "setup" && ["unit", "tile", "peek"].includes(a)) { setupClick(e); return; }
  switch (a) {
    case "board":
      openBoard(Number(el.dataset.group??ui.group??0));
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
    case "deedgo": dlg.close(); ui.sel=el.dataset.id; render(); showPlace(); break;
    case "home": ui.screen="title"; ui.notice=""; render(); break;
    case "guide": guide(); break;
    case "book": info(`<h2>${tr("Records","Kỷ lục")}</h2>`+cupRecord(S,tr)+beastLink(S,tr)+`<h3>${tr("Areas","Khu vực")}</h3>${AREAS.map(a=>`<p>${cleared(S,a.final)?"★":"☆"} ${tr(...a.name)} · ${a.stages.filter(id=>cleared(S,id)).length}/${a.stages.length} ${tr("stages","màn")}</p>`).join("")}`+scrapbook(S,tr)); break;
    case "daily": enterStage(dailyStage(S,today(),topLevel(j)).id,0,today()); window.scrollTo(0,0); break;
    case "town": ui.screen="town"; ui.sel=null; ui.notice=""; dlg.open && dlg.close(); render(); break;
    case "areas": leaveEnd(); dlg.open && dlg.close(); save(); goAreas(); break;
    case "heroes": if(j.delve) break; leaveEnd(); dlg.open && dlg.close(); ui.screen="heroes"; ui.notice=""; save(); render(); break;
    case "area": { const area=AREAS.find(x=>x.id===el.dataset.k), tier=tierOpen(S,area,ui.view.tier)?ui.view.tier:0; goAreas(area.stages.findLast(id=>stageOpen(S,id,tier)) ?? area.stages[0],tier); break; }
    case "tier": { const area=AREAS.find(x=>x.id===ui.view.area), tier=Number(el.dataset.i); goAreas(area.stages.find(id=>stageOpen(S,id,tier) && !cleared(S,id,tier)) ?? area.final,tier); break; }
    case "pickstage": if(ui.view.stage===el.dataset.k) { if(stageOpen(S,el.dataset.k,ui.view.tier)) { enterStage(el.dataset.k,ui.view.tier); window.scrollTo(0,0); } break; } ui.view.stage=el.dataset.k; { const y=scrollY; render(); window.scrollTo(0,y); $(`.stage-node[data-k="${el.dataset.k}"]`)?.focus({preventScroll:true}); } break;
    case "gostage": goAreas(el.dataset.k,Number(el.dataset.i)||0); break;
    case "scout": { const o=j.over, id=el.dataset.k; if(j.delve) break; if(o) { leaveEnd(); goAreas(id,o.tier); } openScout(id,ui.view.tier).catch(console.error); break; }
    case "scoutpick": if(field(S,el.dataset.k,Number(el.dataset.i))) { sfx("level"); save(); render(); openScout(ui.view.stage,ui.view.tier).catch(console.error); } break;
    case "metguild": { const y=scrollY; ui.view.met=ui.view.met===el.dataset.k?null:el.dataset.k; render(); window.scrollTo(0,y); $(`[data-act="metguild"][data-k="${el.dataset.k}"]`)?.focus({preventScroll:true}); break; }
    case "enterstage": enterStage(el.dataset.k,ui.view.tier); window.scrollTo(0,0); break;
    case "nextstage": case "again": { const o=j.over; if(!o) break; const id=a==="again"?o.id:el.dataset.k; leaveEnd(); ui.view={...ui.view,area:areaOf(id).id,stage:id,tier:o.tier}; enterStage(id,o.tier,a==="again"?o.daily:null); window.scrollTo(0,0); break; }
    case "quit": showBoard(`<h2>${tr("Leave the stage?","Rời màn này?")}</h2><p>${tr("You keep the XP and relics you already have. Next time the stage starts from the first fight.","XP và cổ vật đã có thì vẫn giữ. Lần sau vào lại, bạn đánh từ trận đầu.")}</p><div class="sheet-foot"><button class="primary" data-act="closedlg">${tr("Stay","Ở lại")}</button><button data-act="doquit">${tr("Leave","Rời màn")}</button></div>`); break;
    case "doquit": if(!j.delve) break; { const {region:id,tier}=j.delve; dlg.close(); leaveStage(); save(); goAreas(id,tier); } break;
    case "hero": openHero(el.dataset.k); break;
    case "way": if(S.unlocked.includes(el.dataset.k) && !j.delve && !j.encounter) { const y=dlg.scrollTop, k=el.dataset.k, i=Number(el.dataset.i); j.styles[k]=i; save(); openHero(k); dlg.scrollTop=y; $(`#dlg [data-act="way"][data-i="${i}"]`)?.focus({preventScroll:true}); } break;
    case "herofilter": ui.view.cls=el.dataset.k; { const y=scrollY; render(); window.scrollTo(0,y); } break;
    case "field": if(field(S,el.dataset.k,Number(el.dataset.i))) { sfx("level"); dlg.open && dlg.close(); save(); render(); } break;
    case "shelf": { const y=dlg.open?dlg.scrollTop:0, k=el.dataset.k; showBoard(relicSheet(S,tr,t,k)); dlg.scrollTop=y; dlgbody.querySelector(`.tile[data-k="${k}"]`)?.focus({preventScroll:true}); break; }
    case "wear": if(wear(S,el.dataset.k,el.dataset.i)) { const y=dlg.scrollTop; ui.notice=""; save(); render(); showBoard(relicSheet(S,tr,t,el.dataset.k)); dlg.scrollTop=y; } break;
    case "offer": if(offerOf(S)) showBoard(offerSheet(S,el.dataset.k,tr)); break;
    case "takehero": pickHero(el.dataset.k); break;
    case "demo": openDemo(el.dataset.k,el.dataset.i); break;
    case "demoagain": render(); break;
    case "demoback": closeDemo(); break;
    case "demojoin": closeDemo(true); break;
    case "continue": resume(); break;
    case "prize": {
      const k=el.dataset.k;
      if (!j.reward) break;
      if (k==="heal") heal(.35);
      else if (k==="camp") { if(!j.reward.camp) break; const line=campCard(j.reward.camp)[3]; if(!useCamp(S)) break; dlogPush(line); sfx(["nurse","dawn"].includes(j.reward.camp.id)?"heal":"tap"); }
      else if (k==="drill" && j.reward.drill) live().forEach(who=>(j.xp[who]=(j.xp[who]??0)+j.reward.drill));
      else if (!j.reward.options.includes(k)) break;
      else { gainRelic(S,k); if(!j.relics.includes(k)) ui.notice=j.reward.last?`${tr(`${RELICS[k].name} is in your collection, but you already wear three relics.`,`${t(RELICS[k].name)} đã vào bộ sưu tập, nhưng bạn đang mang đủ ba món rồi.`)} <button data-act="shelf" data-k="${k}">${tr("Swap one for it","Đổi lấy món này")}</button>`:tr(`${RELICS[k].name} is in your collection. Open Heroes after this stage to choose which relics to wear.`,`${t(RELICS[k].name)} đã vào bộ sưu tập. Đánh xong màn này, bạn mở mục Tướng để chọn cổ vật mang theo.`); }
      const {last,foes}=j.reward; j.reward=null; save();
      if(last) finishStage(true,{foes}); else walkOn();
      break;
    }
    case "follow": case "personal": {
      if(a==="follow" && !follow(S,el.dataset.k)) break;
      const arc=chronicles[j.follow]; dlg.open && dlg.close();
      if(j.personal.stage===0 && !j.delve && !j.over) { ui.screen="town"; ui.sel=j.node=arc.place; save(); render(); }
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
    case "tale": {
      const d=j.delve;
      if(!d?.open || nodeOf(d).kind!=="event") break;
      const tale=taleOf(j,S.told), result=settleTale(S,tale,Number(el.dataset.i),roll,el.dataset.who);
      if(result) { d.open=false; ui.onward=true; }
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
        save();
        render(); openNovel();
      }
      break;
    case "sel": ui.sel = el.dataset.id; ui.notice = ""; render(); document.querySelector(`.landmark[data-id="${ui.sel}"]`)?.focus({preventScroll:true}); showPlace(); break;
    case "unsel": { const id=ui.sel; ui.sel=null; render(); $(`.landmark[data-id="${id}"]`)?.focus({preventScroll:true}); break; }
    case "go": goTown(el.dataset.id); break;
    case "ledger": showBoard(ledgerPage(S,tr)); break;
    case "cup": {
      const match=ui.screen==="town" && !j.done.brawl && cupBattle(S); if(!match) break;
      j.prev=j.node; j.node="brawl"; startSetup({...match,kind:"town",node:"brawl"}); break;
    }
    case "advance": if(canAdvance(S,el.dataset.k)) showBoard(crossing(el.dataset.k)); break;
    case "ascend": ascend(el.dataset.k,Number(el.dataset.i)); break;
    case "opt": chooseOption(el.dataset.id,Number(el.dataset.i),el.dataset.who); break;
    case "closedlg": { const y=scrollY; dlg.close(); if(ui.onward && ui.screen==="delve" && j.delve && !j.delve.open) { ui.onward=false; walkOn(); break; } render(); window.scrollTo(0,y); break; }
    case "transfer": openTransfer(); break;
    case "copycode": copyCode(); break;
    case "filecode": fileCode(); break;
    case "pickfile": $("#codefile").click(); break;
    case "readcode": readCode($("#theircode").value); break;
    case "usecode": if(ui.incoming) swapSave(()=>{ replaceSave({...ui.incoming,settings:{...S.settings}}); return true; }); break;
    case "oldsave": swapSave(bringBack); break;
    case "settings": dlgbody.innerHTML = `<h2>${tr("Settings","Cài đặt")}</h2><p class="tip">${tr("These change the sound and how battles look. They never change who wins.","Chỉnh âm thanh và cách xem trận đấu. Không làm thay đổi thắng thua.")}</p>${soundSettings()}${motionSetting()}${presentationSettings(S.settings,"2")}<p><button data-act="transfer">⇄ ${tr("Play on another device","Chơi tiếp trên máy khác")}</button></p><p><button class="primary" data-act="closedlg">${tr("Done","Xong")}</button></p>`; dlg.showModal(); break;
    case "visit": if(ui.screen==="delve") arrive(); break;
    case "skipstop": dlg.close(); j.delve.open=false; walkOn(); break;
    case "vault": {
      if(!j.delve?.open || nodeOf(j.delve).kind!=="vault") break;
      const who=opener(); dlg.close();
      if(who) { sfx("key"); openLoot("vault",3); break; }
      const c=attempt(j,"force",6,(hash(`${j.seed}:vault:${j.delve.region}:${S.journeys}`)%6)+1,el.dataset.who), line=`${C(c.who).name}: 🎲 ${c.die}${c.mod?` + ${c.mod} = ${c.total}`:""}`;
      if(c.ok) { sfx("key"); openLoot("vault",3); break; }
      knock(j,c.who,-.12); j.xp[c.who]=(j.xp[c.who]??0)+LESSON; j.delve.open=false; sfx("bump");
      dlogPush(tr(`${line}. The door wins. ${C(c.who).name} is hurt but learns something (+${LESSON} XP).`,`${line}. Cánh cửa thắng. ${C(c.who).name} bị thương nhưng rút ra bài học (+${LESSON} XP).`)); save(); render(); break;
    }
    case "rest": {
      if(!j.delve?.open || nodeOf(j.delve).kind!=="rest") break;
      if(el.dataset.k==="sleep") { heal(REST); sfx("heal"); endRest(tr("Everyone slept well and healed 50% HP.","Cả đội ngủ một giấc ngon và hồi 50% máu.")); }
      else if(CAMPFIRE[el.dataset.k]) { const done=byTheFire(S,el.dataset.k,drill()); if(!done) break; sfx(done.trade==="Flailer"?"level":"heal"); endRest(named(CAMPFIRE[done.trade].done,done.who),done.time); }
      else { const xp=drill(); live().forEach(k=>j.xp[k]=(j.xp[k]??0)+xp); sfx("level"); endRest(tr(`The training is done, and everyone gains ${xp} XP.`,`Tập xong, mỗi người nhận ${xp} XP.`)); }
      break;
    }
    case "restore": {
      const d=j.delve, k=el.dataset.k; if(!d?.open || nodeOf(d).kind!=="rest" || !d.fallen.includes(k)) break;
      heal(WAKE); d.fallen=d.fallen.filter(x=>x!==k); j.hp[k]=.5;
      sfx("ascend"); endRest(`${C(k).name} ${tr("is back on their feet at half HP, just as Clause 7 promised.","đứng dậy với nửa máu, đúng như Điều 7 đã hứa.")}`); break;
    }
    case "rescue": { dlg.close(); const d = j.delve, how = el.dataset.how ?? "quiet"; const c = attempt(j, "nimble", 6, (hash(j.seed + ":rescue:" + S.journeys) % 6) + 1, el.dataset.who), r = `${C(c.who).name}: 🎲 ${c.die}${c.mod ? ` + ${c.mod} = ${c.total}` : ""}`;
      if (how === "quiet" && c.ok) { dlogPush(`${r}. `+tr("The net comes loose without a sound.","Tấm lưới tuột ra không một tiếng động.")); d.open = false; freeWick(); save(); ui.screen="delve"; render(); }
      else { if (how === "quiet") dlogPush(`${r}. `+tr("The captors wake!","Bọn canh giữ tỉnh dậy!")); startSetup({ foes: ["netter", "netter"], lvl: j.delve.level, might: j.delve.might, kind: "delve", captors: true, headStart: how === "quiet" ? { 0: 0, 1: 30 } : { 0: 0, 1: 0 }, start: "Frog Captors." }); } break; }
    case "style": case "swapstyle": {
      const k=el.dataset.k, p=ui.battle.party.find(x=>x.key===k), i=a==="style" ? Number(el.dataset.i) : 1-p.styleIndex;
      j.styles[k]=p.styleIndex=i; ui.told=k; ui.battle.sel=null;
      const h=C(k).styles[i].home; if(!ui.battle.party.some(q=>q!==p && q.col===h[0] && q.row===h[1])) { p.col=h[0]; p.row=h[1]; }
      render(); if(a==="swapstyle") $(`[data-act="swapstyle"][data-k="${k}"]`)?.focus({preventScroll:true}); break;
    }
    case "coach": { // one change of place or style, the one that wins the most rehearsals; nothing is spent
      const b=ui.battle, was=b.party.map(p=>({...p})), told=lesson(curSetup,b.party,battleOpts(b),false);
      const line=coachLine(told,{name:k=>C(k).name,style:(k,i)=>C(k).styles[i].name},tr);
      if(told.best) { b.party.forEach((p,i)=>{ const q=told.best.party[i]; Object.assign(p,{col:q.col,row:q.row,styleIndex:q.styleIndex}); j.styles[p.key]=p.styleIndex; }); }
      b.sel=null; ui.told=null; rehearsal(b); ui.coached={line,was:told.best?was:null,key:ui.tried.key}; save(); render(); $('.fightbar .primary')?.focus({preventScroll:true}); break;
    }
    case "uncoach": { const b=ui.battle; ui.coached?.was?.forEach((q,i)=>{ Object.assign(b.party[i],{col:q.col,row:q.row,styleIndex:q.styleIndex}); j.styles[q.key]=q.styleIndex; }); ui.coached=null; save(); render(); break; }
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
    case "afterbattle": ui.screen="town"; render(); break;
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
  if (ui.screen==="demo" && !dlg.open && e.key==="Escape") { e.preventDefault(); return closeDemo(); }
  if (replay && ui.screen === "battle" && (e.key === " " || e.key === "Escape")) { if (replay) { replay.skipCut = true; if (e.key === "Escape") { replay.speed = 0; replay.paused = false; } } e.preventDefault(); return; }
  if (ui.screen==="delve" && !dlg.open && e.target.tagName!=="SELECT" && ["ArrowRight","ArrowDown"].includes(e.key)) { e.preventDefault(); arrive(); }
});
document.addEventListener("click", e => { if (e.target.closest("#cutin")) replay && (replay.skipCut = true); });
dlg.addEventListener("cancel",()=>{ ui.onward=false; if (["town","areas","heroes","delve"].includes(ui.screen)) render(); });
// A first visit sees the cover; everyone else goes straight back to where they were.
try { if(isFresh()) render(); else resume(); sessionStorage.removeItem(TRIAL); }
catch(e) { if(!undoTrial()) throw e; }
if (["localhost","127.0.0.1"].includes(location.hostname)) window.__p = { nowPlaying, S: () => S, ui: () => ui, J, arrive, enterStage, finishStage, save, render, resume };
