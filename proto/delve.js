// Delves: seeded random grid floors with fog, locks before keys, monsters that move after each party step.
export const W = 13, H = 9;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const key = (x, y) => x + "," + y;

function carve(r) {
  const g = Array.from({ length: H }, () => Array(W).fill("#"));
  const st = [[1, 1]]; g[1][1] = ".";
  while (st.length) { const [x, y] = st[st.length - 1];
    const opts = N4.map(([dx, dy]) => [x + dx * 2, y + dy * 2, dx, dy]).filter(([nx, ny]) => nx > 0 && ny > 0 && nx < W - 1 && ny < H - 1 && g[ny][nx] === "#");
    if (!opts.length) { st.pop(); continue; }
    const [nx, ny, dx, dy] = opts[Math.floor(r() * opts.length)]; g[y + dy][x + dx] = "."; g[ny][nx] = "."; st.push([nx, ny]); }
  // a few extra openings, and one small room
  for (let i = 0; i < 4; i++) { const x = 2 + Math.floor(r() * (W - 4)), y = 2 + Math.floor(r() * (H - 4)); if (g[y][x] === "#" && (x % 2 === 0) !== (y % 2 === 0)) g[y][x] = "."; }
  const rx = 4 + 2 * Math.floor(r() * 3), ry = 3 + 2 * Math.floor(r() * 2); for (let dy = -1; dy <= 0; dy++) for (let dx = 0; dx <= 1; dx++) if (ry + dy > 0 && rx + dx < W - 1) g[ry + dy][rx + dx] = ".";
  return g;
}
function bfsDist(g, from, block = new Set()) {
  const d = new Map([[key(...from), 0]]), q = [from];
  while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy, k = key(nx, ny);
    if (nx < 0 || ny < 0 || nx >= W || ny >= H || g[ny][nx] === "#" || d.has(k) || block.has(k)) continue; d.set(k, d.get(key(x, y)) + 1); q.push([nx, ny]); } }
  return d;
}
import { FOES } from "./data.js";
const MONSTERS = { 1: ["netter", "toad", "piglet", "mimic", "slinger"], 2: ["brute", "netter", "mimic", "brute", "toad"] };
const BEHAVIOR = Object.fromEntries(Object.entries(FOES).map(([k, f]) => [k, f.behavior]));

export function genFloor(seed, floor, o = {}) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const r = rng(seed * 31 + floor * 977 + attempt * 13);
    const g = carve(r), ent = [1, 1 + 2 * Math.floor(r() * 4)], ex = [W - 2, 1 + 2 * Math.floor(r() * 4)];
    g[ent[1]][ent[0]] = "."; g[ex[1]][ex[0]] = ".";
    const dist = bfsDist(g, ent); if (!dist.has(key(...ex))) continue;
    // path entrance -> exit
    const path = []; let cur = ex; const dd = dist;
    while (key(...cur) !== key(...ent)) { path.push(cur); const nxt = N4.map(([dx, dy]) => [cur[0] + dx, cur[1] + dy]).filter(([x, y]) => dd.has(key(x, y)) && dd.get(key(x, y)) < dd.get(key(...cur))); if (!nxt.length) break; cur = nxt[0]; }
    path.reverse();
    let gate = null;
    for (let i = Math.floor(path.length / 2); i < path.length - 2; i++) { const p = path[i]; if (!bfsDist(g, ent, new Set([key(...p)])).has(key(...ex))) { gate = p; break; } }
    const floors = [...dist.keys()].map(k => k.split(",").map(Number));
    const reach = gate ? bfsDist(g, ent, new Set([key(...gate)])) : dist;
    const used = new Set([key(...ent), key(...ex)]); if (gate) used.add(key(...gate));
    const pickCell = (pred, far = 0) => { const c = floors.filter(([x, y]) => !used.has(key(x, y)) && pred(x, y) && dist.get(key(x, y)) >= far); if (!c.length) return null; const p = c[Math.floor(r() * c.length)]; used.add(key(...p)); return p; };
    const inReach = (x, y) => reach.has(key(x, y));
    const F = { w: W, h: H, floor, grid: g, entrance: ent, exit: ex, gate, key: gate ? pickCell(inReach, 6) : null, heal: pickCell(inReach, 4), altar: o.altar ? pickCell(inReach, 5) : null, captive: o.captive ? { pos: pickCell(inReach, 6), who: o.captive } : null, chests: [], monsters: [] };
    if (gate && !F.key) continue;
    for (let i = 0; i < 2; i++) { const p = pickCell(() => true, 3); if (p) F.chests.push({ x: p[0], y: p[1], kind: ["supply", "relic"][i % 2], open: false }); }
    const types = o.monsters ?? (o.crypt ? ["clerk","slinger","mimic","brawler","netter"] : MONSTERS[Math.min(2, floor)] ?? MONSTERS[2]);
    types.forEach((t, i) => { const p = pickCell(() => true, 5); if (p) F.monsters.push({ id: "m" + i, type: t, x: p[0], y: p[1], behavior: BEHAVIOR[t], hidden: t === "mimic", noticed: false, lost: 0, alive: true }); });
    if (o.boss) F.monsters.push({ id: "boss", type: o.guardian ?? (o.crypt ? "inspector" : "troll"), x: ex[0], y: ex[1], behavior: "boss", noticed: true, lost: 0, alive: true });
    const mp = F.monsters.find(m => m.type === "mimic"); if (mp) F.chests.push({ x: mp.x, y: mp.y, kind: "mimic", open: false, fake: true });
    // Picked last, so the rest of the floor is the same with or without it.
    F.event = pickCell(inReach, 3);
    return F;
  }
  throw new Error("could not generate floor");
}

export function sightRadius(night, nightSight) { return (night ? 1 : 3) + (nightSight ? 1 : 0); }
export function reveal(F, rev, pos, rad) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (Math.abs(x - pos[0]) + Math.abs(y - pos[1]) <= rad) rev.add(key(x, y)); }

// One monster turn after the party steps. Returns the id of a monster that now touches the party (a fight), plus who started it.
export function monsterTurn(F, party, seed, turn, visible) {
  const r = rng(seed * 7919 + F.floor * 101 + turn);
  const occ = new Set(F.monsters.filter(m => m.alive).map(m => key(m.x, m.y)));
  const open = (x, y) => x >= 0 && y >= 0 && x < W && y < H && F.grid[y][x] !== "#" && !occ.has(key(x, y)) && !(F.gate && F.gate[0] === x && F.gate[1] === y && !F.gateOpen) && !(x === party[0] && y === party[1]);
  const d = (m) => Math.abs(m.x - party[0]) + Math.abs(m.y - party[1]);
  for (const m of F.monsters.filter(m => m.alive)) {
    const before = visible(m.x, m.y);
    if (m.hidden) continue; if (m.behavior === "boss" || m.behavior === "ambusher") { if (d(m) <= 1) return { m, by: "monster", seen: before }; continue; }
    const step = toward => { const opts = N4.map(([dx, dy]) => [m.x + dx, m.y + dy]).filter(([x, y]) => open(x, y)); if (!opts.length) return; opts.sort((a, b) => toward * ((Math.abs(a[0] - party[0]) + Math.abs(a[1] - party[1])) - (Math.abs(b[0] - party[0]) + Math.abs(b[1] - party[1]))) || 0);
      const p = opts[0]; occ.delete(key(m.x, m.y)); m.x = p[0]; m.y = p[1]; occ.add(key(m.x, m.y)); };
    const rand = () => { const opts = N4.map(([dx, dy]) => [m.x + dx, m.y + dy]).filter(([x, y]) => open(x, y)); if (!opts.length) return; const p = opts[Math.floor(r() * opts.length)]; occ.delete(key(m.x, m.y)); m.x = p[0]; m.y = p[1]; occ.add(key(m.x, m.y)); };
    if (m.behavior === "wanderer") rand();
    else if (m.behavior === "heavy") { if (turn % 2 === 0) { if (d(m) <= 5) { m.noticed = true; step(1); } else rand(); } }
    else if (m.behavior === "chaser" || m.behavior === "sentry") { if (d(m) <= 3) { m.noticed = true; m.lost = 0; step(1); } else if (m.noticed && m.lost++ < 5) step(1); }
    else if (m.behavior === "skittish") { if (d(m) <= 4) step(-1); else rand(); }
    if (d(m) <= 1) return { m, by: "monster", seen: before };
  }
  return null;
}
export function touching(F, party) { const m = F.monsters.find(m => m.alive && !m.hidden && Math.abs(m.x - party[0]) + Math.abs(m.y - party[1]) <= 1); return m ? { m, by: "party" } : null; }

// Only plan through explored tiles. Resolve encounters separately, one step at a time.
export function exploredRoute(d, x, y, canOpen) {
  const seen = new Set(d.rev), queue = [[...d.pos, []]];
  seen.delete(key(...d.pos));
  for (const [a,b,steps] of queue) {
    if (x===a && y===b) return steps;
    for (const [dx,dy] of N4) {
      const nx=a+dx, ny=b+dy;
      if (!seen.delete(key(nx,ny)) || d.F.grid[ny][nx]==="#") continue;
      if (!canOpen && d.F.gate && nx===d.F.gate[0] && ny===d.F.gate[1]) continue;
      queue.push([nx,ny,[...steps,[nx,ny]]]);
    }
  }
  return [];
}
