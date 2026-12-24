// Deterministic auto-battle on an 18-tile field (6 cols x 3 rows). Pure function of the setup: no Math.random.
import { CHARACTERS, FOES, FORMATIONS } from "./data.js";

export const COLS = 6, ROWS = 3, MAX_TICKS = 700;

export function makeUnit(id, side, def, col, row, style, level = 1) {
  const f = 1 + (level - 1) * 0.08;
  const hp = Math.round(def.hp * f);
  return {
    id, side, name: def.name, cls: def.cls, face: def.face, maxHp: hp, hp, power: def.power * f, speed: def.speed,
    col, row, charge: 40 + def.speed * 2, gauge: 0, cd: 6, ultUsed: false,
    attack: def.attack, skillId: def.skill?.id ?? def.skill ?? null, ultId: def.ult?.id ?? null,
    move: style.move, home: style.home, prio: style.prio, variant: style.variant ?? "a",
    skip: 0, guard: 0, deflect: 0, mark: 0, taunt: 0, boost: 0, burn: 0, alive: true,
  };
}

export function buildSetup(party, formationId, opts = {}) {
  // party: [{key, col, row, styleIndex, level}]
  const units = [];
  party.forEach((p, i) => {
    const d = CHARACTERS[p.key], s = d.styles[p.styleIndex ?? 0];
    units.push(makeUnit("p" + i, 0, d, p.col ?? s.home[0], p.row ?? s.home[1], s, p.level ?? 1));
  });
  const form = FORMATIONS[formationId];
  const used = new Set();
  form.foes.forEach((k, i) => {
    const d = FOES[k];
    let [c, r] = d.home;
    while (used.has(c + "," + r)) { r = (r + 1) % ROWS; if (!used.has(c + "," + r)) break; c = c === 5 ? 3 : c + 1; }
    used.add(c + "," + r);
    const u = makeUnit("e" + i, 1, { ...d, hp: Math.round(d.hp * form.scale) }, c, r,
      { move: d.move, home: [c, r], prio: d.prio, variant: "a" });
    u.skillId = d.skill ?? null;
    units.push(u);
  });
  if (opts.flustered) { const e = units.find(u => u.side === 1); if (e) e.skip = 1; }
  if (opts.guardsDown) units.filter(u => u.side === 1).forEach(u => (u.hp = Math.round(u.hp * 0.85)));
  return { units, formation: formationId };
}

const dir = u => (u.side === 0 ? 1 : -1);
const foesOf = (units, u) => units.filter(x => x.alive && x.side !== u.side);
const alliesOf = (units, u) => units.filter(x => x.alive && x.side === u.side);
const at = (units, c, r) => units.find(x => x.alive && x.col === c && x.row === r);
const exposed = u => (u.side === 0 ? u.col >= 3 : u.col <= 2);

function reachSets(units, u) {
  const foes = foesOf(units, u), d = dir(u), p = u.attack.pattern, out = [];
  if (p === "melee" || p === "sweep") {
    for (const f of foes) if (Math.abs(f.col - u.col) <= 1 && Math.abs(f.row - u.row) <= 1) {
      if (f.col - u.col === -d && f.col !== u.col) continue; // adjacent "ahead" only, same column allowed
      let hits = [f];
      if (p === "sweep") hits = foes.filter(x => x.col === f.col);
      out.push({ primary: f, hits });
    }
  } else if (p === "lance") {
    // first unit in the row ahead; an ally in front blocks
    let c = u.col + d; let first = null;
    while (c >= 0 && c < COLS) { const x = at(units, c, u.row); if (x) { first = x; break; } c += d; }
    if (first && first.side !== u.side) {
      const hits = [first];
      if (u.cls === "Poker") { // Reach: also the next unit in the row at half strength (flagged)
        let c2 = first.col + d, second = null;
        while (c2 >= 0 && c2 < COLS) { const x = at(units, c2, u.row); if (x) { second = x; break; } c2 += d; }
        if (second && second.side !== u.side) hits.push(Object.assign({}, { half: true }, { ref: second }));
      }
      out.push({ primary: first, hits });
    }
  } else if (p === "lob") {
    for (const f of foes) out.push({ primary: f, hits: [f] });
  } else if (p === "burst") {
    for (const f of foes) if (Math.abs(f.col - u.col) <= 3) {
      out.push({ primary: f, hits: foes.filter(x => Math.abs(x.col - f.col) + Math.abs(x.row - f.row) <= 1) });
    }
  }
  return out;
}

function sortKey(units, u, cand, key) {
  const f = cand.primary;
  switch (key) {
    case "nearest": return Math.abs(f.col - u.col) + Math.abs(f.row - u.row);
    case "sameRow": return f.row === u.row ? 0 : 1;
    case "frontMost": return u.side === 0 ? -f.col * -1 + 0 : -f.col; // lower = nearer to us
    case "backMost": return u.side === 0 ? -f.col : f.col;
    case "lowestHp": return f.hp;
    case "marked": return f.mark > 0 ? 0 : 1;
    case "highestPower": return -f.power;
    case "isolated": return foesOf(units, u).some(x => x !== f && Math.abs(x.col - f.col) + Math.abs(x.row - f.row) === 1) ? 1 : 0;
    default: return 0;
  }
}
// frontMost: for party attackers, foes with the lowest column are front; for enemies, highest column is front.
function frontMost(u, f) { return u.side === 0 ? f.col : -f.col; }

export function pickTarget(units, u, sets) {
  if (!sets.length) return null;
  const taunter = sets.find(s => s.primary.taunt > 0);
  if (taunter) return taunter;
  const keys = [...u.prio, "dist", "row", "id"];
  return [...sets].sort((a, b) => {
    for (const k of keys) {
      let ka, kb;
      if (k === "frontMost") { ka = frontMost(u, a.primary); kb = frontMost(u, b.primary); }
      else if (k === "dist") { ka = Math.abs(a.primary.col - u.col); kb = Math.abs(b.primary.col - u.col); }
      else if (k === "row") { ka = a.primary.row; kb = b.primary.row; }
      else if (k === "id") { ka = a.primary.id; kb = b.primary.id; }
      else { ka = sortKey(units, u, a, k); kb = sortKey(units, u, b, k); }
      if (ka !== kb) return ka < kb ? -1 : 1;
    }
    return 0;
  })[0];
}
export function whyTarget(u, t) {
  const k = u.prio[0];
  const m = { nearest: "nearest", sameRow: "same row", frontMost: "front-most", backMost: "back-most", lowestHp: "lowest Dignity", marked: "marked", highestPower: "highest Power", isolated: "isolated" };
  return m[k] ?? k;
}

function passiveMult(units, u, t) {
  let m = 1;
  if (u.cls === "Flailer") m *= 1 + (1 - u.hp / u.maxHp) * 0.6; // Frenzy
  if (u.cls === "Skulker") { // Backstab: from behind or an isolated unit
    const behind = t.side === 1 ? u.col > t.col : u.col < t.col;
    const alone = !alliesOf(units, t).some(x => x !== t && Math.abs(x.col - t.col) + Math.abs(x.row - t.row) === 1);
    if (behind || alone) m *= 1.3;
  }
  if (exposed(t)) m *= 1.25; // Exposed units take more
  if (u.boost > 0) m *= 1.5;
  return m;
}
function hurt(ctx, u, t, mult, label, opts = {}) {
  let dmg = u.power * mult * passiveMult(ctx.units, u, t);
  if (opts.half) dmg *= 0.5;
  if (t.deflect > 0) { t.deflect--; ctx.log(`${t.name} deflects the hit and counters.`); ctx.pop(t, "Deflected!"); counter(ctx, t, u); return 0; }
  if (t.guard > 0) { dmg *= 0.5; t.guard--; }
  dmg = Math.max(1, Math.round(dmg));
  ctx.last = ctx.tick; t.hp -= dmg; t.gauge += dmg * 0.9; u.gauge += dmg * 0.7;
  ctx.pop(t, "-" + dmg);
  if (t.hp <= 0) { t.hp = 0; t.alive = false; ctx.log(`${t.name} is ${t.side === 0 ? "Humiliated" : "Flustered"} and leaves the field.`); }
  return dmg;
}
function counter(ctx, from, to) { const d = Math.max(1, Math.round(from.power * 0.6)); to.hp = Math.max(0, to.hp - d); ctx.pop(to, "-" + d); if (to.hp <= 0) { to.alive = false; ctx.log(`${to.name} is ${to.side === 0 ? "Humiliated" : "Flustered"} and leaves the field.`); } }

function applyRider(ctx, u, t) {
  const r = u.attack.rider;
  if (!r || !t.alive) return;
  if (r === "mark") { t.mark = 6; ctx.pop(t, "Marked"); }
  if (r === "push") {
    const c = t.col + dir(u);
    if (c >= 0 && c < COLS && !at(ctx.units, c, t.row)) { t.col = c; ctx.pop(t, "Pushed"); }
  }
  if (r === "burn") t.burn = 3;
}
function status(u, n) { return u.cls === "Muddler" ? n + 1 : n; } // Spellcraft

function fxHit(ctx, u, hits, recipe) { ctx.fx.push({ recipe, from: [u.col, u.row], to: hits.map(h => [h.col, h.row]) }); }

const ATTACK_RECIPES = { "Shield Bash": "bash", "Hex Bolt": "hex", "Mark": "ledger", "Staff Jab": "jab", "Thrown Cards": "cards", "Eviction Notice": "ember" };

function doAttack(ctx, u, set) {
  const { primary } = set;
  const hits = set.hits.map(h => h.ref ?? h);
  fxHit(ctx, u, hits, ATTACK_RECIPES[u.attack.name] ?? (u.side === 1 ? "foehit" : "slash"));
  ctx.log(`${u.name} uses ${u.attack.name} on ${primary.name} (${pickWhy(u)}).`);
  set.hits.forEach(h => {
    const tgt = h.ref ?? h;
    if (!tgt.alive) return;
    const dealt = hurt(ctx, u, tgt, u.attack.mult, u.attack.name, { half: !!h.half });
    if (dealt > 0) applyRider(ctx, u, tgt);
  });
  if (u.boost > 0) u.boost--;
}
function pickWhy(u) { return whyTarget(u, null); }

// --- skills & ultimates ---
const skills = {
  shield(ctx, u) {
    if (u.variant === "a") {
      alliesOf(ctx.units, u).filter(a => a.row === u.row).forEach(a => { a.guard = 2; ctx.pop(a, "Guarded"); });
      ctx.fx.push({ recipe: "shield", from: [u.col, u.row], to: alliesOf(ctx.units, u).filter(a => a.row === u.row).map(a => [a.col, a.row]) });
      ctx.log(`${u.name} raises Shield Up: his whole row is guarded.`); return true;
    }
    const b = alliesOf(ctx.units, u).find(a => a !== u && a.row === u.row && a.col === u.col - dir(u));
    if (!b) return false;
    [u.col, b.col] = [b.col, u.col]; u.taunt = 3; ctx.pop(u, "Taunt");
    ctx.fx.push({ recipe: "shield", from: [u.col, u.row], to: [[u.col, u.row]] });
    ctx.log(`${u.name} swaps with ${b.name} and leaves a taunt.`); return true;
  },
  duck(ctx, u) {
    const sets = foesOf(ctx.units, u); if (!sets.length) return false;
    if (u.variant === "a") {
      const t = [...sets].sort((a, b) => b.power - a.power)[0];
      t.skip = status(u, 2); ctx.pop(t, "Quack!"); ctx.fx.push({ recipe: "duck", from: [u.col, u.row], to: [[t.col, t.row]] });
      ctx.log(`${u.name} casts Duck Charm: ${t.name} becomes a duck for ${t.skip} actions.`);
    } else {
      sets.forEach(t => { t.skip = status(u, 1); ctx.pop(t, "Quack!"); });
      ctx.fx.push({ recipe: "duck", from: [u.col, u.row], to: sets.map(t => [t.col, t.row]) });
      ctx.log(`${u.name} casts Duck Charm on everyone. Every foe skips an action.`);
    }
    return true;
  },
  collect(ctx, u) {
    const sets = reachSets(ctx.units, u);
    if (u.variant === "a") { // ranged payment: lob on marked foe
      const marked = foesOf(ctx.units, u).filter(f => f.mark > 0);
      const t = marked[0] ?? null; if (!t) return false;
      ctx.fx.push({ recipe: "coins", from: [u.col, u.row], to: [[t.col, t.row]] });
      ctx.log(`${u.name} Collects from range: ${t.name} pays a Bill.`);
      hurt(ctx, u, t, 1.8, "Collect"); t.mark = 0; return true;
    }
    const s = sets.find(x => x.primary.mark > 0) ?? sets[0]; if (!s) return false;
    ctx.fx.push({ recipe: "coins", from: [u.col, u.row], to: [[s.primary.col, s.primary.row]] });
    ctx.log(`${u.name} Collects in person from ${s.primary.name}.`);
    hurt(ctx, u, s.primary, s.primary.mark > 0 ? 2.4 : 1.1, "Collect"); s.primary.mark = 0; return true;
  },
  elevenses(ctx, u) {
    if (u.variant === "a") { u.deflect = 1; ctx.pop(u, "Elevenses"); ctx.fx.push({ recipe: "crumbs", from: [u.col, u.row], to: [[u.col, u.row]] }); ctx.log(`${u.name} takes elevenses. The next hit will be deflected.`); return true; }
    const near = alliesOf(ctx.units, u).filter(a => Math.abs(a.col - u.col) + Math.abs(a.row - u.row) <= 1 && a.hp < a.maxHp);
    if (!near.length) return false;
    near.forEach(a => { const h = Math.round(a.maxHp * 0.18); a.hp = Math.min(a.maxHp, a.hp + h); ctx.pop(a, "+" + h); });
    ctx.fx.push({ recipe: "crumbs", from: [u.col, u.row], to: near.map(a => [a.col, a.row]) });
    ctx.log(`${u.name} shares a snack with the adjacent allies.`); return true;
  },
  shuffle(ctx, u) {
    const foes = foesOf(ctx.units, u); if (foes.length < (u.variant === "a" ? 2 : 1)) return false;
    if (u.variant === "a") {
      const [a, b] = [...foes].sort((x, y) => x.col - y.col || x.row - y.row);
      const last = foes[foes.length - 1] === a ? foes[0] : foes[foes.length - 1];
      swap(a, b === a ? last : b); ctx.fx.push({ recipe: "shuffle", from: [u.col, u.row], to: [[a.col, a.row], [b.col, b.row]] });
      ctx.log(`${u.name} shuffles ${a.name} and ${b.name}.`);
    } else {
      const f = [...foes].sort((x, y) => Math.abs(x.col - u.col) - Math.abs(y.col - u.col))[0];
      swap(u, f); ctx.fx.push({ recipe: "shuffle", from: [u.col, u.row], to: [[f.col, f.row]] });
      ctx.log(`${u.name} swaps tiles with ${f.name}.`);
    }
    return true;
  },
  claim(ctx, u) {
    const foes = foesOf(ctx.units, u); if (!foes.length) return false;
    const col = u.variant === "a" ? [...foes].sort((a, b) => Math.abs(a.col - u.col) - Math.abs(b.col - u.col))[0].col : foes.reduce((m, f) => (u.side === 0 ? Math.min(m, f.col) : Math.max(m, f.col)), u.side === 0 ? 9 : -9);
    const hits = foes.filter(f => f.col === col);
    ctx.fx.push({ recipe: "inferno", from: [u.col, u.row], to: hits.map(h => [h.col, h.row]) });
    ctx.log(`${u.name} Claims column ${col + 1}: ${hits.map(h => h.name).join(", ")} burns.`);
    hits.forEach(h => { hurt(ctx, u, h, 1.0, "Claim"); h.burn = 3; });
    return true;
  },
};
function swap(a, b) { [a.col, b.col] = [b.col, a.col]; [a.row, b.row] = [b.row, a.row]; }
const ults = {
  scream: { ok: (ctx, u) => foesOf(ctx.units, u).filter(f => f.row === u.row).length >= 1, run(ctx, u) {
    const t = foesOf(ctx.units, u).filter(f => f.row === u.row); t.forEach(f => { f.skip = status(u, 2); ctx.pop(f, "Rattled"); });
    ctx.fx.push({ recipe: "scream", from: [u.col, u.row], to: t.map(f => [f.col, f.row]) }); ctx.log(`${u.name}: "PLEASE DON'T." Foes in his row are Rattled.`); } },
  typo: { ok: (ctx, u) => foesOf(ctx.units, u).length >= 2, run(ctx, u) {
    const f = [...foesOf(ctx.units, u)].sort((a, b) => a.col - b.col); const a = f[0], b = f[f.length - 1]; swap(a, b);
    ctx.fx.push({ recipe: "typo", from: [u.col, u.row], to: [[a.col, a.row], [b.col, b.row]] }); ctx.log(`${u.name} casts Grand Typo: ${a.name} and ${b.name} trade places.`);
    foesOf(ctx.units, u).forEach(x => hurt(ctx, u, x, 0.9, "Grand Typo")); } },
  notice: { ok: (ctx, u) => foesOf(ctx.units, u).some(f => f.mark > 0), run(ctx, u) {
    const t = foesOf(ctx.units, u).filter(f => f.mark > 0); ctx.fx.push({ recipe: "coins", from: [u.col, u.row], to: t.map(f => [f.col, f.row]) });
    ctx.log(`${u.name} serves Final Notice. Every marked foe pays at once.`); t.forEach(f => { hurt(ctx, u, f, 2.6, "Final Notice"); f.mark = 0; }); } },
  hour: { ok: (ctx, u) => alliesOf(ctx.units, u).some(a => a.hp / a.maxHp < 0.6), run(ctx, u) {
    const a = alliesOf(ctx.units, u); a.forEach(x => { const h = Math.round(x.maxHp * 0.33); x.hp = Math.min(x.maxHp, x.hp + h); x.skip = 0; x.burn = 0; ctx.pop(x, "+" + h); });
    ctx.fx.push({ recipe: "crumbs", from: [u.col, u.row], to: a.map(x => [x.col, x.row]) }); ctx.log(`${u.name} rings the Eleventh Hour. Everyone is healed by a third.`); } },
  house: { ok: (ctx, u) => foesOf(ctx.units, u).length >= 1, run(ctx, u) {
    alliesOf(ctx.units, u).forEach(a => { a.boost = 3; ctx.pop(a, "House Wins"); });
    ctx.fx.push({ recipe: "sparkle", from: [u.col, u.row], to: alliesOf(ctx.units, u).map(a => [a.col, a.row]) }); ctx.log(`${u.name}: the House Wins. Allies' next three hits are stronger.`); } },
  dragon: { ok: (ctx, u) => foesOf(ctx.units, u).length >= 1, run(ctx, u) {
    const foes = foesOf(ctx.units, u); const t = [...foes].sort((a, b) => Math.abs(a.col - u.col) - Math.abs(b.col - u.col))[0];
    const hits = foes.filter(f => f.row === t.row || f.col === t.col);
    ctx.fx.push({ recipe: "dragon", from: [u.col, u.row], to: hits.map(h => [h.col, h.row]) }); ctx.log(`${u.name} has a Dragon Moment! Flame across a row and a column.`);
    hits.forEach(h => { hurt(ctx, u, h, 1.7, "Dragon Moment"); h.burn = 3; }); } },
};

function stepToward(ctx, u, tc, tr) {
  const options = [];
  for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const c = u.col + dc, r = u.row + dr;
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS || at(ctx.units, c, r)) continue;
    options.push({ c, r, d: Math.abs(c - tc) + Math.abs(r - tr) });
  }
  const cur = Math.abs(u.col - tc) + Math.abs(u.row - tr);
  options.sort((a, b) => a.d - b.d || a.c - b.c || a.r - b.r);
  if (options[0] && options[0].d < cur) { u.col = options[0].c; u.row = options[0].r; return true; }
  return false;
}
function moveGoal(ctx, u) {
  const foes = foesOf(ctx.units, u);
  const near = [...foes].sort((a, b) => dist(u, a) - dist(u, b))[0];
  if ((u.move === "hold" || u.move === "kite") && ctx.tick - ctx.last < 50) return u.home; // sudden death: after a lull everyone closes in
  if (u.move === "hold" || u.move === "kite") return [near ? near.col - dir(u) : u.home[0], near ? near.row : u.home[1]];
  if (!near) return u.home;
  if (u.move === "stepup") return [near.col - dir(u), near.row];
  if (u.move === "rush") return [near.col - dir(u), near.row];
  if (u.move === "flank") return [near.col + dir(u), near.row];
  return u.home;
}
const dist = (a, b) => Math.abs(a.col - b.col) + Math.abs(a.row - b.row);

export function simulate(setup, opts = {}) {
  const units = setup.units.map(u => ({ ...u }));
  const frames = []; let tick = 0, cur = { log: [], fx: [], pops: [] };
  const ctx = { units, tick: 0, last: 0, fx: [], log: m => cur.log.push(m), pop: (u, text) => cur.pops.push({ id: u.id, text }) };
  const snap = (actor, ev) => frames.push({ tick, actor: actor?.id ?? null, units: units.map(u => ({ id: u.id, col: u.col, row: u.row, hp: u.hp, maxHp: u.maxHp, alive: u.alive, gauge: Math.min(100, Math.round(u.gauge)), status: statusText(u) })), log: cur.log, fx: cur.fx, pops: cur.pops, ev });
  const flush = (actor, ev) => { cur.fx = ctx.fx; ctx.fx = []; snap(actor, ev); cur = { log: [], fx: [], pops: [] }; };
  snap(null, "start");
  // Prep from roleplay carries in as `opts.prep`: a quarter of charge for one unit
  if (opts.prep) { const u = units.find(x => x.side === 0 && x.alive); if (u) u.charge += 25; }
  while (tick < MAX_TICKS) {
    const side0 = units.some(u => u.side === 0 && u.alive), side1 = units.some(u => u.side === 1 && u.alive);
    if (!side0 || !side1) break;
    tick++; ctx.tick = tick;
    const order = units.filter(u => u.alive).sort((a, b) => a.id < b.id ? -1 : 1);
    for (const u of order) {
      if (!u.alive) continue;
      u.charge += u.speed; u.gauge += 0.3;
      if (u.charge < 100) continue;
      u.charge -= 100;
      if (u.cd > 0) u.cd--;
      if (u.burn > 0) { u.burn--; u.hp -= 4; cur.pops.push({ id: u.id, text: "-4" }); if (u.hp <= 0) { u.alive = false; u.hp = 0; cur.log.push(`${u.name} burns out.`); flush(u, "burn"); continue; } }
      ["mark", "taunt"].forEach(k => { if (u[k] > 0) u[k]--; });
      if (u.skip > 0) { u.skip--; cur.log.push(`${u.name} is busy quacking and skips an action.`); cur.pops.push({ id: u.id, text: "Skipped" }); flush(u, "skip"); continue; }
      // 1. ultimate  2. skill  3. attack  4. move
      const ult = u.ultId && ults[u.ultId];
      if (ult && !u.ultUsed && u.gauge >= 100 && ult.ok(ctx, u)) { u.ultUsed = true; u.gauge = 0; cur.log.push(`★ ${u.name} unleashes ultimate!`); ult.run(ctx, u); flush(u, "ult"); continue; }
      if (u.skillId && u.cd <= 0 && skills[u.skillId]?.(ctx, u)) { u.cd = 6; flush(u, "skill"); continue; }
      const sets = reachSets(units, u), pick = pickTarget(units, u, sets);
      if (pick) { doAttack(ctx, u, pick); flush(u, "attack"); continue; }
      const [gc, gr] = moveGoal(ctx, u);
      const from = [u.col, u.row];
      if (stepToward(ctx, u, gc, gr)) { cur.log.push(`${u.name} moves to column ${u.col + 1}, row ${u.row + 1}.`); flush(u, "move"); }
    }
    if (tick % 40 === 0) { /* standoff check */ }
  }
  const win = !units.some(u => u.side === 1 && u.alive), lose = !units.some(u => u.side === 0 && u.alive);
  const result = win ? "victory" : lose ? "defeat" : "standoff";
  cur.log.push(result === "victory" ? "The foes are Flustered. Victory!" : result === "defeat" ? "The party is Humiliated. Nobody is dead; they are just embarrassed." : "Time runs out. It is a standoff.");
  flush(null, "end");
  return { frames, result, ticks: tick, survivors: units.filter(u => u.side === 0).map(u => ({ id: u.id, hp: u.hp, alive: u.alive })), units };
}
function statusText(u) { const s = []; if (u.skip > 0) s.push("🦆"); if (u.guard > 0) s.push("🛡"); if (u.mark > 0) s.push("◎"); if (u.burn > 0) s.push("🔥"); if (u.deflect > 0) s.push("↩"); if (u.taunt > 0) s.push("!"); if (u.boost > 0) s.push("★"); return s.join(""); }

// What a player sees at setup: first target for each unit in the current formation.
export function firstTargets(setup) {
  const out = {};
  for (const u of setup.units) {
    if (u.side !== 0) continue;
    const sets = reachSets(setup.units, u); const p = pickTarget(setup.units, u, sets);
    out[u.id] = p ? { name: p.primary.name, id: p.primary.id, why: whyTarget(u, p.primary) } : null;
  }
  return out;
}
