import { CHARACTERS, CLASSES, START_UNLOCKED, NODES, EDGES, EVENTS, FORMATIONS, FOES, ITEMS, REGIONS } from "./data.js";
import { buildSetup, simulate, firstTargets } from "./sim.js";
import { createFx } from "./fx.js";

const KEY = "dm-proto-v1";
const $ = s => document.querySelector(s);
const app = $("#app"), dlg = $("#dlg"), dlgbody = $("#dlgbody");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ICON = { rest: "🍺", event: "📜", battle: "⚔️", secret: "❓", landmark: "⚓", gate: "🚧" };

// ---------- state ----------
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
let S = (() => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } })() ?? { seed: (Date.now() % 1e9) | 1, unlocked: [...START_UNLOCKED], district: { ferry: "Disputed", runs: 0, history: [] }, run: null };
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
let ui = { screen: S.run ? (S.run.over ? "end" : "map") : "title", sel: null, battle: null, notice: "" };
if (S.run && !S.run.main) { ui.screen = "pick"; }

const R = () => S.run;
const knacks = () => partyKeys().map(k => CHARACTERS[k].knack);
const partyKeys = () => [R().main, ...R().party];
const classesInParty = () => partyKeys().map(k => CHARACTERS[k].cls);
const lvl = k => 1 + Math.floor((R().xp[k] ?? 0) / 30);

// ---------- run setup ----------
function offerMains() {
  const r = rng(S.seed); const pool = [...S.unlocked];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, 3); // seeded and saved, so a reload shows the same three
}
function newRun() {
  S.seed = ((S.seed * 1664525 + 1013904223) >>> 0) | 1;
  S.run = { seed: S.seed, offers: offerMains(), main: null, party: [], bench: [], cands: [], moves: 6, used: 0, node: "tavern", prev: "tavern", done: {}, opened: {}, items: [], revealed: {}, flags: {}, hp: {}, xp: {}, styles: {}, over: null, log: [], settled: false };
  S.district.runs++;
  ui = { screen: "pick", sel: null, battle: null, notice: "" }; save(); render();
}
function pickMain(key) {
  const run = R(); run.main = key;
  const r = rng(run.seed ^ 0x9e37), rest = S.unlocked.filter(k => k !== key);
  for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
  const c = rest.slice(0, 3); if (c.length < 3) c.push("journeyman");
  run.cands = c.map((k, i) => ({ key: k, at: i < 2 ? "tavern" : "ferry" }));
  // The first two are sitting at the Tavern: hiring is free, so the first battle can already be three against the enemy.
  ui.screen = "map"; ui.sel = "tavern"; save(); render();
}

// ---------- helpers ----------
const actNo = () => Math.min(3, 1 + Math.floor(R().used / 2));
const nodeVisible = id => !NODES[id].hidden || R().revealed[id];
const isGateOpen = id => !!R().opened[id];
function canOpen(id) { const g = NODES[id].gate; return knacks().some(k => g.knack.includes(k)) || g.item && R().items.some(i => g.item === i) ? true : false; }
function gateHow(id) {
  const g = NODES[id].gate; const kn = partyKeys().find(k => g.knack.includes(CHARACTERS[k].knack));
  if (kn) return `${CHARACTERS[kn].name}'s ${CHARACTERS[kn].knack}`;
  const it = g.item && R().items.find(i => i === g.item); return it ? ITEMS[it] : null;
}
function neighbours(id) { const out = []; for (const [a, b] of EDGES) { if (a === id) out.push(b); else if (b === id) out.push(a); } return out.filter(nodeVisible); }
function path(from, to) { // BFS; closed gates only as a destination
  const q = [[from]], seen = new Set([from]);
  while (q.length) { const p = q.shift(), last = p[p.length - 1]; if (last === to) return p;
    for (const n of neighbours(last)) { if (seen.has(n)) continue; seen.add(n); if (NODES[n].type === "gate" && !isGateOpen(n) && n !== to) continue; q.push([...p, n]); } }
  return null;
}
const isSafe = id => ["rest", "landmark"].includes(NODES[id].type);
const hpPct = k => R().hp[k] ?? 1;
function healAll() { R().hp = {}; }
const chipFor = k => { const c = CHARACTERS[k] ?? { cls: "Brandisher" }; return `<span class="chip" style="background:${CLASSES[c.cls].color}33">${CLASSES[c.cls].glyph} ${c.cls}</span>`; };
const toast = m => { ui.notice = m; render(); };

// ---------- render ----------
function nav() {
  const run = R();
  $("#nav").innerHTML = run && run.main ? `<span>Moves left <b>${run.moves - run.used}</b>/${run.moves}</span><span>Act <b>${actNo()}</b>/3</span><button class="small" data-act="newrun">Restart run</button>` : "";
}
function render() {
  nav();
  const f = { title, pick, map: mapScreen, setup, battle: battleScreen, end: endScreen }[ui.screen];
  app.innerHTML = ""; f();
  if (ui.notice) { const n = document.createElement("div"); n.className = "card"; n.style.marginBottom = "10px"; n.setAttribute("role", "status"); n.textContent = ui.notice; app.prepend(n); }
}
function unitCard(k, extra = "") {
  const c = CHARACTERS[k] ?? { name: "Journeyman", cls: "Brandisher", face: "🧑", blurb: "A plain citizen with no Calling.", hp: 80, power: 9, speed: 9, knack: "—" };
  return `<div class="card"><div class="row" style="align-items:center;gap:10px"><span class="face">${c.face}</span><div><h3>${c.name}</h3>${chipFor(k)}</div></div>
  <p class="dim" style="margin:.4em 0">${c.blurb}</p><p class="tip">Dignity ${c.hp} · Power ${c.power} · Speed ${c.speed} · Knack: <b>${c.knack}</b></p>${c.attack ? `<p class="tip">Attack: ${c.attack.name} (${c.attack.pattern}) · Skill: ${c.skill.name} · Ultimate: ${c.ult.name}</p>` : ""}${extra}</div>`;
}
function title() {
  const hasRun = R() && !R().over;
  app.innerHTML = `<div class="hero"><h2>Mudwick Muster</h2><p class="dim">A town where adventuring is a licensed trade and every prophecy has a small-print clause.<br>Pick a Main, hire two companions, explore the map, and win the fights by <i>where</i> your party stands.</p>
  <p><button class="primary" data-act="newrun">Start a new run</button> ${hasRun ? `<button data-act="continue">Continue run</button>` : ""}</p>
  <p class="tip">District: the ferry is <b>${S.district.ferry}</b> · Runs played: ${S.district.runs}</p></div>`;
}
function pick() {
  const run = R();
  app.innerHTML = `<h2>Pick your Main</h2><p class="dim">Three random unlocked characters are offered (seeded, so a reload shows the same three). The Main sets the run's goal and cannot be replaced except by ending the run. Nobody is rolled for, bought or duplicated.</p>
  <div class="mains">${run.offers.map(k => unitCard(k, `<p class="tip">${CHARACTERS[k].terms}</p><button class="primary" data-act="main" data-k="${k}">Take ${CHARACTERS[k].name}</button>`)).join("")}</div>`;
}

// ---------- map ----------
function partyPanel() {
  const run = R(), slots = [run.main, ...run.party];
  const card = (k, main) => `<div class="pc ${main ? "main" : ""}"><b>${CHARACTERS[k]?.face ?? "🧑"} ${CHARACTERS[k]?.name ?? "Journeyman"}</b> ${main ? '<span class="tag">Main</span>' : ""}<br>${chipFor(k)} <span class="tip">Lv ${lvl(k)}</span><div class="hpbar"><i style="width:${hpPct(k) * 100}%"></i></div><div class="tip">Knack: ${CHARACTERS[k]?.knack ?? "—"}</div></div>`;
  return `<div class="card party"><div class="row3">${slots.map((k, i) => card(k, i === 0)).join("")}${slots.length < 3 ? `<div class="pc empty">Empty slot. Battles scale to party size.</div>` : ""}</div>
  ${run.items.length ? `<p class="tip">Items: ${run.items.map(i => ITEMS[i]).join(", ")}</p>` : ""}</div>`;
}
function mapScreen() {
  const run = R(), cur = run.node, sel = ui.sel ?? cur;
  const lines = EDGES.filter(([a, b]) => nodeVisible(a) && nodeVisible(b)).map(([a, b]) => `<line x1="${NODES[a].x}" y1="${NODES[a].y}" x2="${NODES[b].x}" y2="${NODES[b].y}" stroke="#ffffff40" stroke-width=".5" stroke-dasharray="${(NODES[a].type === "gate" && !isGateOpen(a)) || (NODES[b].type === "gate" && !isGateOpen(b)) ? "1.5 1.5" : "0"}"/>`).join("");
  const nodes = Object.entries(NODES).map(([id, n]) => {
    const done = run.done[id], locked = n.type === "gate" && !isGateOpen(id), haunt = id === "ferry" && run.cands.some(c => c.at === "ferry");
    return `<button class="node ${id === sel ? "sel" : ""} ${done ? "done" : ""} ${n.lead ? "lead" : ""} ${locked ? "locked" : ""} ${nodeVisible(id) ? "" : "hidden"}" style="left:${n.x}%;top:${n.y}%" data-act="sel" data-id="${id}" aria-label="${n.name}, ${n.type}">${n.type === "secret" ? "✨" : ICON[n.type]}${haunt ? '<span class="banner">🚩</span>' : ""}<span class="lab">${n.name}</span></button>`;
  }).join("");
  const rl = [["docks", 6, 4], ["market", 68, 4], ["under", 56, 94]].map(([r, x, y]) => `<span class="region" style="left:${x}%;top:${y}%">${REGIONS[r]}</span>`).join("");
  app.innerHTML = `<div class="maplay"><div><div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>${rl}${nodes}<span class="marker" style="left:${NODES[cur].x}%;top:${NODES[cur].y}%">🚩</span></div>
  <p class="tip">Click a place to preview it (free). Walking costs nothing; entering an Event, Battle or Secret costs one Move. Glowing rings are the run's leads. Goal: <b>settle the ferry dispute</b>, by words (The Ferry Dispute) or by force (Guildhall).</p>${partyPanel()}</div>
  <div>${nodePanel(sel)}</div></div>`;
}
function nodePanel(id) {
  const n = NODES[id], run = R(), here = run.node === id, done = run.done[id], out = run.moves - run.used;
  let body = `<h2>${ICON[n.type]} ${n.name}</h2><p>${n.text}</p>`;
  const reachable = path(run.node, id);
  if (n.type === "battle") { const f = FORMATIONS[n.battle]; body += `<p class="tip">Enemy: ${f.foes.map(k => `${FOES[k].face} ${FOES[k].name} <span class="chip">${CLASSES[FOES[k].cls].glyph}${FOES[k].cls}</span>`).join(" · ")}</p>`; }
  if (n.type === "event" || n.type === "secret") { const ev = EVENTS[n.event]; body += `<p class="tip">Options: ${ev.options.map(o => o.label + (o.req ? ` (needs ${o.req.cls ?? o.req.knack ?? ITEMS[o.req.item]})` : "") + (o.dice ? ` (d6 ${o.dice.need}+)` : "")).join(" · ")}</p>`; }
  if (n.type === "gate") body += isGateOpen(id) ? `<p>Open.</p>` : canOpen(id) ? `<p class="tip">You can open it with ${gateHow(id)}.</p>` : `<p class="tip">Your party can't open it yet. Swap to someone whose Knack fits at a Rest node or Landmark, or find the item.</p>`;
  if (done) body += `<p><span class="tag">Done this run</span></p>`;
  let btn = "";
  if (!reachable) btn = `<button disabled>No way there yet</button>`;
  else if (n.type === "gate") btn = isGateOpen(id) ? `<button data-act="go" data-id="${id}">Walk there</button>` : `<button class="primary" data-act="go" data-id="${id}">Try the gate</button>`;
  else if (done) btn = `<button data-act="go" data-id="${id}">Walk there</button>`;
  else if (["event", "battle", "secret"].includes(n.type)) btn = out > 0 ? `<button class="primary" data-act="go" data-id="${id}">Enter (spends 1 Move)</button>` : `<button disabled>No Moves left</button>`;
  else btn = here ? "" : `<button data-act="go" data-id="${id}">Walk there</button>`;
  body += `<p>${btn}</p>`;
  if (here && isSafe(id)) body += musterPanel();
  body += `<div class="card" style="margin-top:12px"><h3>The Classifieds</h3><p class="tip">${classifieds()}</p></div>`;
  return `<div class="card">${body}</div>`;
}
function classifieds() {
  const run = R(); const bits = ["KNIGHT seeks gentle employment. No dragons. Apply at The Leaky Tankard.", "WANTED: anyone who has seen the ferry operator's paperwork."];
  if (!run.done.customs) bits.push("LEAD: Customs House has a Permit, if you can survive the forms.");
  if (run.done.customs && !run.revealed.pier) bits.push("RUMOUR: a rowboat under the pier is not entirely empty.");
  if (!run.items.includes("stamp")) bits.push("PERMIT GATE at the toll: Paperwork, Meltdown or a Stamp of Approval.");
  return bits.map(b => `• ${b}`).join("<br>");
}
function musterPanel() {
  const run = R(), here = run.node;
  const hireable = run.cands.filter(c => (c.at === "tavern" && here === "tavern") || (c.at === "ferry" && here === "ferry"));
  const row = (k, buttons) => `<div class="pc"><b>${CHARACTERS[k]?.face ?? "🧑"} ${CHARACTERS[k]?.name ?? "Journeyman"}</b> ${chipFor(k)}<div class="tip">Knack: ${CHARACTERS[k]?.knack}. ${CHARACTERS[k]?.terms ?? ""}<br>Styles: ${CHARACTERS[k].styles.map(s => s.name).join(" / ")}</div>${buttons}</div>`;
  const slots = run.party.length;
  let h = `<hr style="border-color:var(--line)"><h3>Muster Book</h3><p class="tip">Free to swap at safe places. Not during a fight.</p>`;
  h += run.party.map(k => row(k, `<button class="small" data-act="bench" data-k="${k}">Send to bench</button>`)).join("");
  h += run.bench.map(k => row(k, `<button class="small" data-act="hire" data-k="${k}" ${slots >= 2 ? "disabled" : ""}>Re-hire</button>`)).join("");
  h += hireable.map(c => row(c.key, `<button class="small primary" data-act="hire" data-k="${c.key}" ${slots >= 2 ? "disabled" : ""}>Hire (free)</button>`)).join("");
  if (!run.party.length && !run.bench.length && !hireable.length) h += `<p class="tip">Nobody is waiting here.</p>`;
  if (slots >= 2) h += `<p class="tip">Both companion slots are full. Send someone to the bench to swap.</p>`;
  return h;
}

// ---------- actions on map ----------
function walk(id) {
  const run = R(), n = NODES[id], p = path(run.node, id); if (!p) return;
  if (n.type === "gate" && !isGateOpen(id)) {
    if (canOpen(id)) { run.opened[id] = true; run.log.push(`${gateHow(id)} opens ${n.name}.`); ui.notice = `${gateHow(id)} opens the ${n.name}.`; run.node = id; save(); render(); return; }
    ui.notice = `The ${n.name} won't budge. Your party needs one of: ${n.gate.knack.join(", ")}${n.gate.item ? " or " + ITEMS[n.gate.item] : ""}.`; render(); return;
  }
  ui.notice = "";
  run.prev = run.node; run.node = id; ui.sel = id;
  if (run.done[id] || !["event", "battle", "secret"].includes(n.type)) { if (isSafe(id)) healAll(); save(); render(); return; }
  if (run.moves - run.used <= 0) { toast("No Moves left."); return; }
  if (n.type === "battle") return startSetup(id);
  openEvent(id);
}
function endIfOut() { const run = R(); if (!run.over && run.used >= run.moves) finish(false, "The acts run out before the ferry is settled."); }

// ---------- events ----------
function roll(id, i) { return (hash(R().seed + ":" + id + ":" + i) % 6) + 1; }
function openEvent(id) {
  const run = R(), n = NODES[id], ev = EVENTS[n.event];
  const optHtml = ev.options.map((o, i) => {
    let ok = true, why = "";
    if (o.req?.cls && !classesInParty().includes(o.req.cls)) { ok = false; why = `needs a ${o.req.cls}`; }
    if (o.req?.item && !run.items.includes(o.req.item)) { ok = false; why = `needs ${ITEMS[o.req.item]}`; }
    return `<button class="opt" data-act="opt" data-id="${id}" data-i="${i}" ${ok ? "" : "disabled"}>${o.label}<small>${o.req?.cls ? "Class option. " : ""}${o.dice ? `Dice: d6 vs ${o.dice.need}+. ` : "Sure thing. "}${why ? "(" + why + ")" : ""}</small></button>`;
  }).join("");
  dlgbody.innerHTML = `<h2>${ev.title}</h2><p>${ev.text}</p>${optHtml}<p class="tip">A preview spends nothing. Choosing spends this node's Move.</p>`;
  if (!dlg.open) dlg.showModal();
}
function applyOutcome(o, id) {
  const run = R(); let msg = o.text;
  if (o.item && !run.items.includes(o.item)) { run.items.push(o.item); msg += ` (Got: ${ITEMS[o.item]})`; }
  if (o.reveal) { run.revealed[o.reveal] = true; msg += ` (A new place appears: ${NODES[o.reveal].name})`; }
  if (o.flag) run.flags[o.flag] = true;
  if (o.dignity) partyKeys().forEach(k => (run.hp[k] = Math.max(0.15, hpPct(k) + o.dignity / 100)));
  if (o.xp) partyKeys().forEach(k => (run.xp[k] = (run.xp[k] ?? 0) + o.xp));
  return msg;
}
function chooseOption(id, i) {
  const run = R(), ev = EVENTS[NODES[id].event], o = ev.options[i];
  let out = o.out, header = "";
  if (o.dice) { const r = roll(id, i); const win = r >= o.dice.need; out = win ? o.win : o.lose; header = `<p class="tip">d6 → <b>${r}</b> (needs ${o.dice.need}+): ${win ? "success" : "failure"}</p>`; }
  const msg = applyOutcome(out, id);
  run.done[id] = true; run.used++; run.log.push(msg);
  dlgbody.innerHTML = `<h2>${ev.title}</h2>${header}<p>${msg}</p><p><button class="primary" data-act="closedlg">Carry on</button></p>`;
  if (out.victory) { run.over = { win: true, how: out.victory }; }
  save();
}

// ---------- battle setup ----------
function startSetup(id) {
  const run = R(), f = FORMATIONS[NODES[id].battle];
  const used = new Set();
  const party = partyKeys().map((k, idx) => {
    const si = run.styles[k] ?? 0, s = CHARACTERS[k].styles[si]; let [c, r] = s.home;
    for (let t = 0; t < 12 && used.has(c + "," + r); t++) { r = (r + 1) % 3; if (t % 3 === 2) c = (c + 1) % 3; }
    used.add(c + "," + r); return { key: k, col: c, row: r, styleIndex: si, level: lvl(k) };
  });
  ui.battle = { id, party, sel: null, formation: NODES[id].battle };
  ui.screen = "setup"; save(); render();
}
function currentSetup() {
  const b = ui.battle, run = R();
  const s = buildSetup(b.party, b.formation, { flustered: run.flags.flustered && b.id === "guild", guardsDown: run.flags.guardsDown && b.id === "guild" });
  s.units.filter(u => u.side === 0).forEach((u, i) => { u.hp = Math.max(1, Math.round(u.maxHp * hpPct(b.party[i].key))); });
  return s;
}
function fieldHtml(setup, { clickable = false, sel = null, targets = {} } = {}) {
  let tiles = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) tiles += `<div class="tile ${c < 3 ? "p" : "e"} ${c === 3 ? "mid" : ""} ${clickable && c < 3 && !setup.units.some(u => u.alive !== false && u.col === c && u.row === r) && sel ? "drop" : ""}" data-act="tile" data-c="${c}" data-r="${r}"></div>`;
  const units = setup.units.map(u => unitEl(u, { clickable: clickable && u.side === 0, sel: sel === u.id })).join("");
  return `<div class="field" id="field">${tiles}${units}<canvas class="fxc" id="fxc"></canvas></div>`;
}
function unitEl(u, o = {}) {
  const col = CLASSES[u.cls].color;
  return `<div class="unit ${u.side ? "e" : "p"} ${o.clickable ? "clickable" : ""} ${o.sel ? "sel" : ""} ${u.alive === false ? "dead" : ""}" id="u-${u.id}" data-act="unit" data-id="${u.id}" style="left:${u.col * 100 / 6}%;top:${u.row * 100 / 3}%;--c:${col}">
    <div class="tok"><span class="cls">${CLASSES[u.cls].glyph}</span><span class="f">${u.face}</span><span class="n">${u.name}</span><span class="st"></span></div><div class="gauge"><i style="width:${Math.min(100, u.gauge ?? 0)}%"></i></div><div class="bar"><i style="width:${u.hp / u.maxHp * 100}%"></i></div></div>`;
}
function setup() {
  const b = ui.battle, run = R(), s = currentSetup(), tg = firstTargets(s), f = FORMATIONS[b.formation];
  const rows = b.party.map(p => { const c = CHARACTERS[p.key], u = s.units.find(x => x.id === "p" + b.party.indexOf(p)), t = tg[u.id], st = c.styles[p.styleIndex];
    return `<div class="card"><b>${c.face} ${c.name}</b> ${chipFor(p.key)} <span class="tip">Lv ${p.level}</span>
    <div class="stylebtns">${c.styles.map((x, i) => `<button class="${i === p.styleIndex ? "on" : ""}" data-act="style" data-k="${p.key}" data-i="${i}">${x.name}</button>`).join("")}</div>
    <p class="tip">${st.note}<br>Priority: ${st.prio.join(" → ")} · Home: col ${st.home[0] + 1}, row ${st.home[1] + 1}<br>First target now: <b>${t ? t.name + " (" + t.why + ")" : "nobody in reach yet"}</b></p>
    <p class="tip">Skill: ${c.skill.name} · Ult: ${c.ult.name}</p></div>`; }).join("");
  app.innerHTML = `<h2>${f.name}: set up</h2><p class="dim">Enemy formation is shown. Click a character, then a glowing tile, to place them (clicking another character swaps). Pick a fight style each. The preview spends no dice and no time.
  ${run.flags.flustered && b.id === "guild" ? "<br><b>The Inspector is already Flustered.</b> (from the bakery heckle)" : ""}${run.flags.guardsDown && b.id === "guild" ? "<br><b>The guards are down.</b> (the Inspector's team is bruised)" : ""}</p>
  ${fieldHtml(s, { clickable: true, sel: b.sel })}<p class="tip">Cols 1-3 are yours, 4-6 the enemy's. Standing on the other side is <b>Exposed</b>: you take more damage but reach further.</p>
  <div class="cards">${rows}</div><p><button class="primary" data-act="fight">Fight!</button> <button data-act="retreat">Retreat (the Move is spent)</button></p>`;
}
function setupClick(t) {
  const b = ui.battle;
  const el = t.closest("[data-act]"); if (!el) return false;
  const act = el.dataset.act;
  if (act === "unit" && el.dataset.id.startsWith("p")) {
    const idx = Number(el.dataset.id.slice(1));
    if (b.sel === null || b.sel === undefined) b.sel = el.dataset.id;
    else if (b.sel === el.dataset.id) b.sel = null;
    else { const a = b.party[Number(b.sel.slice(1))], c = b.party[idx]; [a.col, c.col] = [c.col, a.col]; [a.row, c.row] = [c.row, a.row]; b.sel = null; }
    render(); return true;
  }
  if (act === "tile" && b.sel) {
    const c = Number(el.dataset.c), r = Number(el.dataset.r);
    if (c < 3 && !b.party.some(p => p.col === c && p.row === r)) { const p = b.party[Number(b.sel.slice(1))]; p.col = c; p.row = r; b.sel = null; render(); return true; }
  }
  return false;
}

// ---------- battle replay ----------
let speed = 1, skipFlag = false, replayRun = 0;
function battleScreen() {
  const b = ui.battle, s = currentSetup();
  app.innerHTML = `<h2>${FORMATIONS[b.formation].name}</h2>${fieldHtml(s)}<div class="statusbar" style="margin-top:8px"><span class="tag">Speed</span><button class="small" data-act="spd" data-v="1">1×</button><button class="small" data-act="spd" data-v="2">2×</button><button class="small" data-act="spd" data-v="0">Skip</button><span class="tip" id="tick"></span></div><div class="log" id="log" aria-live="polite"></div><p id="after"></p>`;
  playBattle(s);
}
async function playBattle(s) {
  const my = ++replayRun, run = R(), b = ui.battle;
  const res = simulate(s, {}); ui.battle.res = res;
  const fx = createFx($("#fxc"), reduced), field = $("#field"), log = $("#log");
  const apply = fr => fr.units.forEach(u => { const e = $("#u-" + u.id); if (!e) return; e.style.left = u.col * 100 / 6 + "%"; e.style.top = u.row * 100 / 3 + "%"; e.classList.toggle("dead", !u.alive); e.querySelector(".bar i").style.width = u.hp / u.maxHp * 100 + "%"; e.querySelector(".gauge i").style.width = u.gauge + "%"; e.querySelector(".st").textContent = u.status; });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  speed = Math.max(speed, 1) === 0 ? 1 : speed;
  for (const fr of res.frames) {
    if (my !== replayRun) return;
    const skip = speed === 0;
    apply(fr);
    $("#tick") && ($("#tick").textContent = `tick ${fr.tick}`);
    fr.log.forEach(l => { const p = document.createElement("p"); p.textContent = l; log.appendChild(p); log.scrollTop = log.scrollHeight; });
    if (!skip) {
      fr.pops.forEach(p => { const u = fr.units.find(x => x.id === p.id), d = document.createElement("div"); d.className = "pop"; d.textContent = p.text; d.style.left = (u.col + 0.5) * 100 / 6 + "%"; d.style.top = u.row * 100 / 3 + "%"; field.appendChild(d); setTimeout(() => d.remove(), 1000); });
      const a = fr.actor && $("#u-" + fr.actor); a?.classList.add("acting");
      await fx.play(fr.fx, speed); a?.classList.remove("acting");
      await sleep(reduced ? 0 : 200 / speed);
    }
  }
  if (my !== replayRun) return;
  finishBattle(res);
}
function finishBattle(res) {
  const run = R(), b = ui.battle, id = b.id, n = NODES[id];
  const out = $("#after");
  const surv = res.units.filter(u => u.side === 0);
  b.party.forEach((p, i) => { const u = surv[i]; run.hp[p.key] = u.alive ? Math.max(0.1, u.hp / u.maxHp) : 0.3; });
  let html = "";
  if (res.result === "victory") {
    run.done[id] = true; const xp = 20 + FORMATIONS[b.formation].foes.length * 8;
    partyKeys().forEach(k => (run.xp[k] = (run.xp[k] ?? 0) + xp));
    html = `<div class="card"><h3>Victory!</h3><p>+${xp} XP each. Nobody died; the Humiliated just need a sit-down. Dignity is carried to the next fight until you rest.</p>`;
    if (id === "guild") { run.over = { win: true, how: "Settled by force: the guild's toll falls." }; }
    if (id === "brawl" && !run.flags.hildaClue) { run.flags.hildaClue = true; if (!S.unlocked.includes("hilda")) { S.unlocked.push("hilda"); html += `<p><b>New in the Muster Book:</b> ${CHARACTERS.hilda.name}, who owns the building the brawl wrecked, wants a word. She is now available as a Main or Candidate in future runs.</p>`; } }
    run.used++; html += `</div>`;
  } else { run.used++; run.node = run.prev; html = `<div class="card"><h3>${res.result === "defeat" ? "Humiliated" : "A standoff"}</h3><p>${res.result === "defeat" ? "The party limps back to the last safe place, embarrassed but alive." : "Neither side blinks. You withdraw. The Move is spent."}</p></div>`; }
  out.innerHTML = `${html}<p><button class="primary" data-act="afterbattle">Back to the map</button></p>`;
  save();
}

// ---------- end ----------
function finish(win, how) { const run = R(); run.over = { win, how }; save(); }
function endScreen() {
  const run = R(), o = run.over;
  if (!run.settled) { // a completed run updates the district exactly once
    run.settled = true; S.district.ferry = o.win ? (o.how.includes("force") ? "Union-held" : "Open (settled)") : "Tolled by the guild";
    S.district.history.push({ run: S.district.runs, outcome: o.how, main: run.main }); save();
  }
  app.innerHTML = `<div class="hero"><h2>${o.win ? "Run complete" : "The district tightens"}</h2><p>${o.how}</p>
  <p class="dim">The ferry dispute is now: <b>${S.district.ferry}</b>. The district was updated once, no matter how often this page reloads.</p>
  <p class="tip">Survival and victory are separate: your party all lived; the Daily Misfortune prints the story either way.</p>
  <p><button class="primary" data-act="newrun">Start another run</button></p>
  <div class="card" style="text-align:left"><h3>District history</h3>${S.district.history.map(h => `<p class="tip">Run ${h.run}: ${CHARACTERS[h.main].name} — ${h.outcome}</p>`).join("")}</div></div>`;
}

// ---------- events ----------
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act, run = R();
  if (ui.screen === "setup" && ["unit", "tile"].includes(a)) { setupClick(e.target); return; }
  switch (a) {
    case "newrun": if (!run || !run.main || run.over || confirm("Abandon the current run and start a new one?")) newRun(); break;
    case "continue": ui.screen = run.over ? "end" : run.main ? "map" : "pick"; render(); break;
    case "main": pickMain(el.dataset.k); break;
    case "sel": ui.sel = el.dataset.id; ui.notice = ""; render(); break;
    case "go": walk(el.dataset.id); break;
    case "hire": { const k = el.dataset.k; if (run.party.length >= 2) break; run.cands = run.cands.filter(c => c.key !== k); run.bench = run.bench.filter(x => x !== k); run.party.push(k); save(); render(); break; }
    case "bench": { const k = el.dataset.k; run.party = run.party.filter(x => x !== k); run.bench.push(k); save(); render(); break; }
    case "opt": chooseOption(el.dataset.id, Number(el.dataset.i)); break;
    case "closedlg": dlg.close(); ui.screen = run.over ? "end" : "map"; if (!run.over) endIfOut(); if (R().over) ui.screen = "end"; save(); render(); break;
    case "style": { const k = el.dataset.k; run.styles[k] = Number(el.dataset.i); const p = ui.battle.party.find(x => x.key === k); p.styleIndex = Number(el.dataset.i); const h = CHARACTERS[k].styles[p.styleIndex].home; if (!ui.battle.party.some(q => q !== p && q.col === h[0] && q.row === h[1])) { p.col = h[0]; p.row = h[1]; } render(); break; }
    case "fight": ui.screen = "battle"; render(); break;
    case "retreat": run.used++; run.node = run.prev; ui.screen = "map"; endIfOut(); if (run.over) ui.screen = "end"; save(); render(); break;
    case "spd": speed = Number(el.dataset.v); break;
    case "afterbattle": ui.screen = run.over ? "end" : "map"; if (!run.over) endIfOut(); if (run.over) ui.screen = "end"; save(); render(); break;
  }
});
dlg.addEventListener("cancel", e => { if (R()?.over || Object.values(R()?.done ?? {}).length) {} });
render();
window.__proto = { S: () => S, ui: () => ui };
