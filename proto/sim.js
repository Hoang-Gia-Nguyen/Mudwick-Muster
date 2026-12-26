// Deterministic auto-battle: 6x3 field, shapes with ranges, 12 statuses, cooldowns, ultimate gauge, Scuffle, Idle/Hurry rules.
// A pure function of its inputs (no Math.random). Hit rolls come from a seeded hash.
import { VETERAN, LEGEND, VETERAN_GAUGE, LEGEND_GAUGE } from "./engine/levels.js";
import { CHARACTERS, FOES, STATUS, OPPOSITE, SHAPES } from "./data.js";
import { branchOf } from "./content/advance.js";
import { TRAITS } from "./content/traits.js";
import { RELICS } from "./content/relics.js";

const ATTACK_FX = { "Shield Bash": "bash", "Hex Bolt": "hex", Strum: "sparkle", Snap: "slash", "Eviction Notice": "ember", Slingshot: "cards", Pebble: "cards" };
for (const d of [...Object.values(CHARACTERS), ...Object.values(FOES)]) if (ATTACK_FX[d.attack.name]) d.attack.effect ??= ATTACK_FX[d.attack.name];

export const COLS = 6, ROWS = 3, HURRY = 14, STANDOFF = 28;
const hash = (a, b) => { let h = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b)) >>> 0; h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0; h = Math.imul(h ^ (h >>> 12), 0x297a2d39) >>> 0; return (h ^ (h >>> 15)) >>> 0; };
export const dirOf = u => (u.side === 0 ? 1 : -1);
const md = (a, b) => Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
const live = (units, f) => units.filter(x => x.alive && (!f || f(x)));
const foesOf = (units, u) => live(units, x => x.side !== u.side);
const alliesOf = (units, u) => live(units, x => x.side === u.side);
const unitAt = (units, c, r) => units.find(x => x.alive && x.col === c && x.row === r);
const exposed = u => (u.side === 0 ? u.col >= 3 : u.col <= 2);
const has = (u, k) => !!u.st[k];
const NAMES = { stun: "Stunned", slow: "Slowed", silence: "Silenced", root: "Rooted", taunt: "Taunting", dazzle: "Dazzled", mark: "Marked", weaken: "Weakened", haste: "Hasted", ward: "Warded", empower: "Empowered", soothe: "Soothed" };

// Leading from the front is the risky job, so close-range leaders get a sturdier coat. The journey still ends if they fall.
export const LEADER_HP = { Brandisher: .3, Flailer: .3, Poker: .3, Skulker: .3, Galloper: .25 };
export const STAND_HP = .25;
export const GUARD = .8; // the Brandisher trait: heroes who stand in front take less damage
export function makeUnit(id, side, def, col, row, style, o = {}) {
  const f = 1 + ((o.level ?? 1) - 1) * 0.08;
  const hp = Math.round(def.hp * f * (1 + (o.isMain ? LEADER_HP[def.cls] ?? 0 : 0)));
  return {
    id, key: o.key ?? null, side, name: def.name, cls: def.cls, role: def.role, face: def.face, sprite: !!def.sprite, color: def.color,
    boss: !!def.boss, immune: [...(def.immune ?? [])],
    maxHp: hp, hp: Math.max(1, Math.round(hp * (o.hpPct ?? 1))), power: def.power * f, speed: def.speed + (o.relics?.includes("boots") ? 1 : 0),
    col, row, charge: 35 + def.speed * 2, gauge: 0, st: {}, fresh: {}, tenacity: 0,
    attack: def.attack, skill: def.skill ?? null, ult: def.ult ?? null, turn: def.turn ?? null, scd: def.skill?.open ?? 0, ucd: def.ult?.open ?? 0,
    move: style.move, home: style.home, prio: style.prio, variant: style.variant ?? "a", isMain: !!o.isMain,
    nightSight: !!def.nightSight, alive: true, lastHitBy: null, dealt: 0, taken: 0, hitBy: {},
  };
}
// The Advance: one permanent branch changes the numbers and adds one or two battle rules.
// Select again after each clause: a pull can change who is adjacent.
function callingTargets(ctx,u,who) {
  const foes=F(ctx,u), team=A(ctx,u), others=team.filter(a=>a!==u);
  const best=(list,score)=>list.sort((a,b)=>score(a)-score(b)).slice(0,1);
  const until=a=>(100-a.charge)/a.speed;
  switch(who){
    case "team":return team;
    case "others":return others;
    case "self":return [u];
    case "leader":return team.filter(a=>a.isMain);
    case "weak":return best(team,a=>a.hp/a.maxHp);
    case "poor":return best(team,a=>a.gauge);
    case "striker":return best(team,a=>-a.power);
    case "slowest":return best(others.length?others:team,a=>-until(a));
    case "near":return best(foes,a=>md(u,a));
    case "far":return best(foes,a=>-md(u,a));
    case "fast":return best(foes,until);
    case "slowfoe":return best(foes,a=>-until(a));
    case "rich":return best(foes,a=>-a.gauge);
    case "strong":return best(foes,a=>-a.power);
    case "frail":return best(foes,a=>a.hp);
    case "enemies":return foes;
    case "line":return foes.filter(a=>a.row===u.row);
    case "marked":return foes.filter(a=>has(a,"mark"));
    case "adjacent":return foes.filter(a=>md(u,a)===1);
  }
  throw Error("Unknown calling target "+who);
}
function callingEffect(ctx,u,t,action){
  switch(action){
    case "swap":
      if(!has(t,"root")&&!has(u,"root")) [t.col,t.row,u.col,u.row]=[u.col,u.row,t.col,t.row];
      break;
    case "leap":{
      const [far]=callingTargets(ctx,u,"far");
      if(!far||has(u,"root")||md(u,far)===1)break;
      const tile=[[1,0],[0,1],[0,-1],[-1,0]].map(([x,y])=>[far.col+x,far.row+y])
        .find(([c,r])=>c>=0&&c<COLS&&r>=0&&r<ROWS&&!unitAt(ctx.units,c,r));
      if(tile)[u.col,u.row]=tile;
      break;
    }
    case "retreat":if(F(ctx,u).length)stepAway(ctx,u);break;
    case "pull":{
      const tile=bfs(ctx,t,(col,row)=>md({col,row},u)<md(t,u));
      if(tile && md({col:tile[0],row:tile[1]},u)<md(t,u))[t.col,t.row]=tile;
      break;
    }
    case "push":pushBack(ctx,u,t);break;
    case "launch":pushBack(ctx,u,t);pushBack(ctx,u,t);break;
    case "lure":applyStatus(ctx,u,t,"taunt");break;
    case "focus":t.gauge+=25;break;
    case "inspire":t.gauge+=45;break;
    case "steal":{const n=Math.min(t.gauge,30);t.gauge-=n;u.gauge+=n;break;}
    case "siphon":{const n=Math.min(t.charge,25);t.charge-=n;u.charge+=n;break;}
    case "clean":case "strip":
      for(const k of Object.keys(t.st))if((STATUS[k].kind==="buff"||k==="taunt")===(action==="strip"))delete t.st[k];
      break;
    case "copy":case "echoBuff":{
      const [src,dst]=action==="copy"?[t,u]:[u,t];
      for(const k of Object.keys(src.st))if(STATUS[k].kind==="buff")applyStatus(ctx,null,dst,k,src.st[k].dur);
      break;
    }
    case "boost":t.charge+=35;break;
    case "delay":t.charge=Math.max(0,t.charge-35);break;
    case "relay":t.charge=Math.max(100,t.charge);break;
    case "relaySmall":t.charge+=50;break;
    case "encore":t.ucd=Math.ceil(t.ucd/2);t.gauge+=50;break;
    case "rewind":t.scd=Math.max(0,t.scd-2);break;
    case "disrupt":if(t.skill)t.scd=Math.min(5,t.scd+2);else t.charge=Math.max(0,t.charge-35);break;
    case "heal":heal(ctx,t,Math.round(t.maxHp*.18));break;
    case "burn":case "echo":damage(ctx,u,t,action==="burn"?1:.65);break;
    case "sight":t.nightSight=true;break;
    default:applyStatus(ctx,u,t,action);
  }
}
// ---------- signature moves (content/arts.js) ----------
const harm=u=>Object.keys(u.st).filter(k=>["control","debuff"].includes(STATUS[k].kind) && k!=="taunt").length;
const HITS=["hit","drain","finish","punish","slam","lucky","burn","echo"];
function artTargets(ctx,u,rule,aim) {
  const near=x=>!rule.reach || inRange(u,x,...rule.reach), foes=F(ctx,u);
  switch(rule.who) {
    case "aim": return aim?.alive ? [aim] : [];
    case "around": return aim ? foes.filter(f=>f===aim || md(f,aim)===1) : [];
    case "cross": return aim ? foes.filter(f=>f.row===aim.row || f.col===aim.col) : [];
    case "front": return foes.filter(f=>f.col===u.col+dirOf(u));
    case "beside": return A(ctx,u).filter(a=>md(u,a)===1);
    case "tough": return foes.filter(near).sort((a,b)=>b.hp-a.hp).slice(0,1);
  }
  // A reach narrows the choice before the best target is picked.
  if(!rule.reach) return callingTargets(ctx,u,rule.who);
  return callingTargets({...ctx,units:ctx.units.filter(x=>x.side===u.side || near(x))},u,rule.who);
}
function artAim(ctx,u,rules) {
  const rule=rules.find(r=>["aim","around","cross"].includes(r.who));
  return rule ? pickFoe(ctx,u,...rule.reach) : null;
}
// The opening rule decides whether the move is worth an action right now.
function artReady(ctx,u,rules) {
  if(!F(ctx,u).length) return false;
  const [first]=rules;
  return artTargets(ctx,u,first,artAim(ctx,u,rules)).some(t=>first.actions.some(({name})=>{
    if(HITS.includes(name)) return true;
    if(name==="heal" || name==="mend" || name==="cure") return t.hp<t.maxHp*.85;
    if(name==="clean") return harm(t)>0;
    if(name==="pay") return u.hp>u.maxHp*.3;
    if(STATUS[name]) return !has(t,name) && !t.immune.includes(name);
    if(name==="leap") return !has(u,"root");
    return true;
  }));
}
function sidle(ctx,u,t,tiles) { // moves u to the first free tile around t
  if(has(u,"root")) return;
  const tile=tiles.map(([x,y])=>[t.col+x,t.row+y]).find(([c,r])=>c>=0 && c<COLS && r>=0 && r<ROWS && !unitAt(ctx.units,c,r));
  if(tile) [u.col,u.row]=tile;
}
function artEffect(ctx,u,t,{name,n},move) {
  const d=dirOf(u), m=n/100;
  switch(name) {
    case "hit": return damage(ctx,u,t,m);
    case "drain": heal(ctx,u,Math.round(damage(ctx,u,t,m)/2)); return;
    case "finish": return damage(ctx,u,t,m*(t.hp<t.maxHp*.4?2:1));
    case "punish": return damage(ctx,u,t,m*(1+.4*harm(t)));
    case "slam": return damage(ctx,u,t,m*u.maxHp/u.power);
    case "lucky": return damage(ctx,u,t,m*(hash(ctx.seed,ctx.rolls++)%2?1.5:.5));
    case "dash": if(md(u,t)>1) sidle(ctx,u,t,[[-d,0],[0,1],[0,-1],[d,0]]); return;
    case "behind": if(!behind(u,t) || md(u,t)>1) sidle(ctx,u,t,[[d,0],[0,1],[0,-1]]); return;
    case "hook": if(md(u,t)>1) sidle(ctx,t,u,[[d,0],[0,1],[0,-1],[-d,0]]); return;
    case "mend": return heal(ctx,t,Math.round(t.maxHp*.1));
    case "cure": return heal(ctx,t,Math.round(t.maxHp*m));
    case "pay": { const cost=Math.min(t.hp-1,Math.round(t.hp*.1)); if(cost>0) { t.hp-=cost; ctx.pop(t,"-"+cost,"dmg"); } return; }
    case "prolong": for(const k of Object.keys(t.st)) if(["control","debuff"].includes(STATUS[k].kind) && k!=="taunt" && !STATUS[k].hard) t.st[k].dur=Math.min(6,t.st[k].dur+2); return;
    case "spread": for(const x of A(ctx,t).filter(x=>x!==t && md(x,t)===1)) for(const k of Object.keys(t.st))
      if(["control","debuff"].includes(STATUS[k].kind) && k!=="taunt" && k!=="stun") applyStatus(ctx,u,x,k); return;
    default: callingEffect(ctx,u,t,name);
  }
}
function runArt(ctx,u,rules,move) {
  const aim=artAim(ctx,u,rules), rolled=new Map(), shown=new Set();
  const lands=t=>{ // one roll per foe and cast, as with every other skill
    if(t.side===u.side) return true;
    if(!rolled.has(t)) {
      const ch=hitChance(u,true,ctx.opts.night), ok=rollHit(ctx,u,ch); rolled.set(t,ok);
      if(!ok) { ctx.pop(t,"Miss"); ctx.log(`${u.name}'s ${move.name} misses ${t.name} (${ch}% to hit).`); }
    }
    return rolled.get(t);
  };
  const from=[u.col,u.row], seen=[], sides=[];
  for(const rule of rules) {
    if(!u.alive) break;
    const targets=artTargets(ctx,u,rule,aim).filter(lands);
    for(const t of targets) if(!shown.has(t)) { shown.add(t); seen.push([t.col,t.row]); sides.push(t.side); }
    for(const action of rule.actions) {
      if(action.name==="scramble") {
        const tiles=targets.map(t=>[t.col,t.row]); targets.forEach((t,i)=>{ [t.col,t.row]=tiles[(i+1)%tiles.length]; });
      } else for(const t of targets) if(t.alive && u.alive) artEffect(ctx,u,t,action,move);
    }
  }
  if(seen.length) ctx.fx.push({recipe:move.fx,from,to:seen,sides});
}
function invokeCalling(ctx,u,kind){
  if(!u.branch||!u.alive)return;
  const {trigger,rules,name}=u.branch;
  if(kind!=="open")u.actions=(u.actions??0)+1;
  if(trigger!==kind && !(trigger==="move"&&u.actions===1) &&
    !(trigger==="second"&&u.actions%2===0) && !(trigger==="third"&&u.actions%3===0))return;
  ctx.pop(u,name[0],"calling"); ctx.log(`${u.name} answers a calling: ${name[0]}.`);
  for(const [who,...actions] of rules){
    const targets=callingTargets(ctx,u,who);
    for(const action of actions){
      if(action==="scramble"){
        const tiles=targets.map(t=>[t.col,t.row]);
        targets.forEach((t,i)=>{[t.col,t.row]=tiles[(i+1)%tiles.length]});
      }else for(const t of targets)if(t.alive&&u.alive)callingEffect(ctx,u,t,action);
    }
  }
}


// party: [{key,col,row,styleIndex,level,hpPct,isMain}] ; foes: [foeId], opts: {lvl}
// Foes are this much tougher than their sheet says, to stand up to full-strength ultimates.
// Bosses keep their sheet: turning the tables at half HP is what makes them last.
const GRIT = 1.15;
// Every foe, bosses too, hits this much harder than its sheet: it pays for the heroes' stronger kits without longer battles.
export const BITE = 1.08;
export function buildSetup(party, foeIds, opts = {}) {
  const units = [];
  party.forEach((p, i) => {
    const d = CHARACTERS[p.key], s = d.styles[p.styleIndex ?? 0];
    const unit = makeUnit("p" + i, 0, d, p.col ?? s.home[0], p.row ?? s.home[1], s, { key: p.key, level: p.level, hpPct: p.hpPct, isMain: p.isMain, relics: opts.relics});
    unit.gauge=30+(p.level>=VETERAN ? VETERAN_GAUGE : 0); // so that most fights see at least one ultimate
    if(p.level>=LEGEND) unit.legend=true;
    const branch=branchOf(p.key,d.cls,p.branch);
    if(branch) Object.assign(unit,{branch,branchIndex:p.branch,gauge:unit.gauge+branch.gauge});
    units.push(unit);
  });
  const used = new Set();
  foeIds.forEach((k, i) => {
    const d = FOES[k]; let [c, r] = d.home, guard = 0;
    while (used.has(c + "," + r) && guard++ < 20) { r = (r + 1) % ROWS; if (r === 0) c = c === 5 ? 3 : c + 1; }
    used.add(c + "," + r);
    units.push(makeUnit("e" + i, 1, { ...d, power: d.power * BITE, hp: Math.round(d.hp * (d.turn ? 1 : GRIT) * (opts.foeHp ?? 1)) }, c, r, { move: d.move, home: [c, r], prio: d.prio, variant: "a" }, { key: k, level: opts.lvl ?? 1 }));
  });
  // Two guardians at one table sit at opposite ends, so neither hides the other.
  const heads = units.filter(u => u.side && u.boss);
  if (heads.length === 2 && foeIds.length === 2) heads.forEach((u, i) => { u.row = i ? ROWS - 1 : 0; u.home = [u.col, u.row]; });
  const trait = TRAITS[opts.trait] ? opts.trait : null;
  if (trait) for (const u of units) if (u.side) {
    u.trait = trait;
    if (trait === "swift") u.speed = Math.round(u.speed * 1.25);
    if (trait === "drilled" && u.skill) { u.skill = { ...u.skill, cd: Math.max(1, u.skill.cd - 1) }; u.scd = 0; }
  }
  return { units, opts };
}

// ---------- shapes & ranges ----------
export function attackRange(att) { const s = SHAPES[att.shape]; return { min: att.min ?? s.min, max: att.max ?? s.max }; }
export function describeShape(att) {
  const { min, max } = attackRange(att);
  return ({
    touch: "reaches an adjacent unit", pole: `reaches ${min} to ${max} in a straight line, blocked by the first foe`, line: `reaches ${min} to ${max} along its row, blocked by the first foe`,
    arc: `lands on a tile ${min} to ${max} away (cannot hit an adjacent unit), ignoring blocking`, burst: `bursts in a plus shape around a foe ${min} to ${max} away`, sweep: "sweeps the whole column ahead",
  })[att.shape];
}
function scan(units, u, dc, dr, max) { // first enemy along a line; allies never block their own side
  for (let k = 1; k <= max; k++) { const x = unitAt(units, u.col + dc * k, u.row + dr * k); if (x && x.side !== u.side) return { x, k }; }
  return null;
}
export function shapeTargets(units, u, att) {
  const { min, max } = attackRange(att), d = dirOf(u), foes = foesOf(units, u), out = [];
  if (att.shape === "touch") foes.forEach(f => md(u, f) === 1 && out.push({ primary: f, hits: [{ u: f, w: 1 }] }));
  else if (att.shape === "pole" || att.shape === "line") {
    const dirs = att.shape === "line" ? [[d, 0]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [dc, dr] of dirs) { const s = scan(units, u, dc, dr, max); if (!s || s.k < min) continue;
      const hits = [{ u: s.x, w: 1 }];
      if (u.cls === "Poker") { const s2 = scan(units, s.x, dc, dr, 1); if (s2) hits.push({ u: s2.x, w: 0.5 }); }
      out.push({ primary: s.x, hits }); }
  } else if (att.shape === "arc") foes.forEach(f => { const m = md(u, f); m >= min && m <= max && out.push({ primary: f, hits: [{ u: f, w: 1 }] }); });
  else if (att.shape === "burst") foes.forEach(f => { const m = md(u, f); if (m >= min && m <= max) out.push({ primary: f, hits: foes.filter(x => md(x, f) <= 1).map(x => ({ u: x, w: 1 })) }); });
  else if (att.shape === "sweep") { const col = foes.filter(f => f.col === u.col + d); if (col.length) out.push({ primary: [...col].sort((a, b) => Math.abs(a.row - u.row) - Math.abs(b.row - u.row))[0], hits: col.map(x => ({ u: x, w: 1 })) }); }
  return out;
}
function key(units, u, cand, k) {
  const f = cand.primary;
  switch (k) {
    case "nearest": return md(u, f); case "sameRow": return f.row === u.row ? 0 : 1;
    case "frontMost": return u.side === 0 ? f.col : -f.col; case "backMost": return u.side === 0 ? -f.col : f.col;
    case "lowestHp": return f.hp; case "lowestHpPct": return f.hp / f.maxHp; case "marked": return has(f, "mark") ? 0 : 1;
    case "highestPower": return -f.power; case "acting": return -f.charge; case "lastAttacker": return u.lastHitBy === f.id ? 0 : 1;
    case "isolated": return foesOf(units, u).some(x => x !== f && md(x, f) === 1) ? 1 : 0;
    case "unmarked": return has(f, "mark") ? 1 : 0; case "healthiest": return -f.hp; case "richest": return -f.gauge;
    case "afflicted": return -harm(f); case "clustered": return -foesOf(units, u).filter(x => x !== f && md(x, f) === 1).length;
    case "byLeader": { const l = units.find(x => x.alive && x.side === u.side && x.isMain) ?? u; return md(l, f); } default: return 0;
  }
}
export function pickTarget(units, u, cands) {
  if (!cands.length) return null;
  const t = cands.filter(c => has(c.primary, "taunt")); if (t.length) cands = t;
  const keys = [...u.prio, "dist", "row", "id"];
  return [...cands].sort((a, b) => { for (const k of keys) {
    let x, y; if (k === "dist") { x = md(a.primary, u); y = md(b.primary, u); } else if (k === "row") { x = a.primary.row; y = b.primary.row; } else if (k === "id") { x = a.primary.id; y = b.primary.id; } else { x = key(units, u, a, k); y = key(units, u, b, k); }
    if (x !== y) return x < y ? -1 : 1; } return 0; })[0];
}
const WHY = { nearest: "nearest", sameRow: "same row", frontMost: "front-most", backMost: "back-most", lowestHp: "lowest Dignity", lowestHpPct: "lowest Dignity %", marked: "marked", highestPower: "highest Power", acting: "acting soonest", lastAttacker: "last attacker", isolated: "isolated", healthiest: "most HP", richest: "fullest gauge", afflicted: "most harmful effects", clustered: "in a group", byLeader: "nearest the leader", unmarked: "unmarked" };
const why = u => WHY[u.prio[0]] ?? u.prio[0];

// ---------- statuses ----------
function statusPower(ctx, src, t, name, dur) {
  const S = STATUS[name]; let d = dur ?? S.dur;
  if (src && src.cls === "Muddler") d += 1;
  if (owns(ctx, src, "watch")) d = Math.max(d, Math.min(6, d * 2));
  if (S.kind === "control" && t.cls === "Flailer") d += 1;
  if (S.kind === "control" && t.boss) d = Math.max(1, Math.ceil(d / 2));
  return d;
}
const owns = (ctx, u, k) => u?.side === 0 && !!ctx.opts.relics?.includes(k);
// A relic does its work: the replay shows its picture over this fighter, and the log names it.
function spark(ctx, id, u) {
  if (ctx.sparks.some(s => s.id === id && s.unit === u.id)) return;
  if (!ctx.sparks.some(s => s.id === id)) ctx.log(`Relic · ${RELICS[id].name}.`);
  ctx.sparks.push({ id, unit: u.id });
}
function applyStatus(ctx, src, t, name, dur, spread = true) {
  if (!t.alive) return false;
  const S = STATUS[name], harmful = S.kind === "control" || S.kind === "debuff";
  if (t.immune.includes(name)) { ctx.pop(t, "Immune"); return false; }
  if (S.hard && t.tenacity > 0) { if (name === "stun") { ctx.pop(t, "Tenacity"); return false; } }
  if (harmful && src && src.side !== t.side && owns(ctx, t, "spoon") && (t.spoon ?? 0) < 2) { t.spoon = (t.spoon ?? 0) + 1; ctx.pop(t, "Sent back"); spark(ctx, "spoon", t); applyStatus(ctx, t, src, name, dur); return false; }
  let d = statusPower(ctx, src, t, name, dur);
  if (S.hard && t.tenacity > 0) d = Math.max(1, Math.floor(d / 2));
  const opp = OPPOSITE[name];
  if (opp && t.st[opp]) { delete t.st[opp]; ctx.pop(t, `${S.name} cancels ${STATUS[opp].name}`); return false; }
  const cur = t.st[name];
  if (cur) { cur.dur = Math.max(cur.dur, d); if (S.max) cur.n = Math.min(S.max, cur.n + 1); }
  else t.st[name] = { dur: d, n: 1 };
  t.fresh[name] = true;
  ctx.pop(t, S.name); ctx.log(`${t.name} is ${NAMES[name]} (${t.st[name].dur} actions left).`);
  if (harmful && src && src.side !== t.side) {
    if (owns(ctx, src, "watch")) { t.charge = Math.max(0, t.charge - 15); spark(ctx, "watch", t); }
    if (spread && owns(ctx, src, "echo")) if (name !== "stun") { const rest = alliesOf(ctx.units, t).filter(x => x !== t && !has(x, name)); if (rest.length) spark(ctx, "echo", src); for (const x of rest) applyStatus(ctx, src, x, name, 1, false); }
    if (owns(ctx, src, "jar") && ++ctx.jar % 5 === 0) { spark(ctx, "jar", src); for (const x of foesOf(ctx.units, src)) wound(ctx, src, x, Math.max(1, Math.round(src.power * 1.5))); }
  }
  return true;
}
function tick(t) {
  for (const k of Object.keys(t.st)) { if (t.fresh[k]) continue; t.st[k].dur--; if (t.st[k].dur <= 0) { delete t.st[k]; if (STATUS[k].hard) t.tenacity = 2; } }
  t.fresh = {};
}

// ---------- damage ----------
function hitChance(u, isSkill, night) {
  let c = 100; if (night && isSkill && !u.nightSight && !u.lantern) c -= 30; if (has(u, "dazzle")) c -= 30; return Math.max(30, c);
}
function rollHit(ctx, u, chance) { if (chance >= 100 || ctx.unleashed) return true; return (hash(ctx.seed, ctx.rolls++) % 100) < chance; }
function behind(a, t) { return t.side === 1 ? a.col > t.col : a.col < t.col; }
function damage(ctx, u, t, mult, o = {}) {
  if (!t.alive) return 0;
  let m = u.power * mult * (o.w ?? 1) * (o.half ? 0.5 : 1);
  if (has(u, "empower")) m *= 1.25; if (has(u, "weaken")) m *= 0.75;
  if (u.cls === "Flailer") m *= 1 + (1 - u.hp / u.maxHp) * 0.6;
  if (u.cls === "Skulker" && (behind(u, t) || has(t, "silence") || has(t, "root"))) m *= 1.3;
  if (t.side === 0 && t.cls === "Brandisher") m *= GUARD;
  if (has(t, "mark")) m *= 1 + 0.25 * t.st.mark.n;
  if (exposed(t) && !owns(ctx, t, "cushion")) m *= 1.25;
  if (u.side === 0 && ctx.opts.relics?.length) {
    const sores = Object.keys(t.st).filter(k => ["control", "debuff"].includes(STATUS[k].kind)).length;
    if (owns(ctx, u, "salt") && sores) { m *= 1 + Math.min(.75, .25 * sores); spark(ctx, "salt", t); }
    if (owns(ctx, u, "temper") && u.hp < u.maxHp * .7) { m *= 1.7; spark(ctx, "temper", u); }
    if (owns(ctx, u, "cushion") && exposed(u)) { m *= 1.4; spark(ctx, "cushion", u); }
    if (owns(ctx, u, "lantern") && (ctx.opts.night || has(t, "dazzle"))) m *= 1.25;
    if (owns(ctx, u, "fang") && !u.sealed) { u.sealed = true; m *= 3; spark(ctx, "fang", t); }
  }
  if (t.st.ward) {
    t.st.ward.n--; if (t.st.ward.n <= 0) delete t.st.ward; ctx.pop(t, "Warded!"); ctx.log(`${t.name}'s Ward absorbs the hit.`);
    if (owns(ctx, t, "receipt")) { heal(ctx, t, Math.round(t.maxHp * .1)); t.gauge += 50; spark(ctx, "receipt", t); }
    if (owns(ctx, t, "needles") && u.alive) { spark(ctx, "needles", t); for (const x of alliesOf(ctx.units, u).filter(x => md(x, u) <= 1)) wound(ctx, t, x, Math.max(1, Math.round(t.power * 1.6))); }
    return 0;
  }
  const mate = owns(ctx, t, "helmet") && alliesOf(ctx.units, t).filter(x => x !== t).sort((a, b) => b.hp - a.hp)[0];
  const d = Math.max(1, Math.round(mate ? m * .4 : m));
  if (mate) { spark(ctx, "helmet", mate); wound(ctx, u, mate, d); }
  if (owns(ctx, u, "bandage")) for (const x of new Set([u, alliesOf(ctx.units, u).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0]])) if (x.hp < x.maxHp) { heal(ctx, x, Math.max(1, Math.round(d * .2))); spark(ctx, "bandage", x); }
  t.gauge += d * 0.9; u.gauge += d * 0.7; t.lastHitBy = u.id;
  wound(ctx, u, t, d);
  if (t.trait === "thorny" && u.alive && u.hp > 1 && md(u, t) <= 1) { ctx.pop(t, "Prickly", "trait"); wound(ctx, t, u, Math.min(u.hp - 1, Math.max(1, Math.round(d * .25)))); }
  if (t.alive && owns(ctx, u, "pen") && (t.inked = (t.inked ?? 0) + 1) % 3 === 1) { spark(ctx, "pen", t); for (const x of alliesOf(ctx.units, t).filter(x => md(x, t) <= 1)) { applyStatus(ctx, u, x, "mark"); applyStatus(ctx, u, x, "weaken"); } }
  if (owns(ctx, u, "kettle") && has(u, "haste")) { const rest = foesOf(ctx.units, u).filter(x => x !== t); if (rest.length) spark(ctx, "kettle", u); for (const x of rest) wound(ctx, u, x, Math.max(1, Math.round(d * .7))); }
  return d;
}
// Habits two friends share: calls back for each one of this kind while the other is still standing.
function habit(ctx, u, id, run) {
  if (u.side === 0) for (const h of ctx.opts.habits ?? []) {
    if (h.habit !== id || !h.between.includes(u.key)) continue;
    const mate = ctx.units.find(x => x.side === 0 && x.alive && x !== u && h.between.includes(x.key));
    if (mate) run(mate, h.close);
  }
}
function shaken(ctx, t) { // the first time someone drops below half HP
  if (t.shaken || t.hp >= t.maxHp / 2) return;
  t.shaken = true;
  if (t.turn) ctx.turning.push(t);
  if (t.trait === "bulwark") applyStatus(ctx, null, t, "ward");
  if (owns(ctx, t, "shell")) { spark(ctx, "shell", t); heal(ctx, t, Math.round(t.maxHp * .25)); applyStatus(ctx, null, t, "ward"); }
  habit(ctx, t, "cover", (mate, close) => { ctx.log(`${mate.name} covers ${t.name}.`); applyStatus(ctx, null, t, "ward"); if (close) heal(ctx, t, Math.round(t.maxHp * .05)); });
  habit(ctx, t, "avenge", (mate, close) => { ctx.log(`${mate.name} wants payback for ${t.name}.`); applyStatus(ctx, null, mate, "empower"); if (close) applyStatus(ctx, null, mate, "haste"); });
}
function heal(ctx, u, n) { const h = Math.min(u.maxHp - u.hp, n); if (h > 0) { u.hp += h; ctx.pop(u, "+" + h, "heal"); } }
// Takes HP away, keeps the tally behind the "why" line, and settles who falls.
function wound(ctx, u, t, d) {
  const real = Math.min(d, t.hp);
  u.dealt += real; t.taken += real; t.hitBy[u.id] = (t.hitBy[u.id] ?? 0) + real;
  t.hp -= d; ctx.pop(t, "-" + d, "dmg"); ctx.hurt.add(t.id);
  if (t.hp > 0) return shaken(ctx, t);
  // A leader with a friend still standing gets one second wind per battle.
  if (t.isMain && !t.stood && alliesOf(ctx.units, t).some(x => x !== t)) {
    t.stood = true; t.hp = Math.max(1, Math.round(t.maxHp * (ctx.opts.stand ?? STAND_HP))); t.gauge += 25;
    ctx.pop(t, "Second wind!", "heal"); ctx.log(`${t.name} gets a second wind.`); applyStatus(ctx, null, t, "ward"); return;
  }
  if (owns(ctx, t, "candle") && !ctx.candle) {
    ctx.candle = true; t.hp = Math.max(1, Math.round(t.maxHp * .4)); t.gauge = 100; ctx.pop(t, "Still standing!", "heal"); ctx.log(`${t.name} refuses to fall.`); spark(ctx, "candle", t); return;
  }
  t.hp = 0; t.alive = false;
  const fell = t.side === 1 ? "is Flustered" : ctx.lethal ? (t.isMain ? "dies" : "is Fallen") : "is Humiliated";
  ctx.log(`${t.name} ${fell} and leaves the field.`); ctx.died.push(t.id);
  if (t.side !== 1) return;
  if (t.trait === "vengeful") for (const x of live(ctx.units, x => x.side === 1)) { ctx.pop(x, "Payback", "trait"); applyStatus(ctx, null, x, "empower"); applyStatus(ctx, null, x, "haste"); }
  if (owns(ctx, u, "boots") && u.alive) { u.charge = Math.max(100, u.charge); applyStatus(ctx, null, u, "empower"); spark(ctx, "boots", u); }
  if (ctx.opts.relics?.includes("pie")) live(ctx.units, x => x.side === 0).forEach(x => { heal(ctx, x, Math.round(x.maxHp * .15)); x.gauge += 20; spark(ctx, "pie", x); });
}
// A boss below half HP changes the fight once (content/bosses.js). It happens between two actions, so nobody loses a blow to it.
function turnTables(ctx, u) {
  for (const k of Object.keys(u.st)) if (["control", "debuff"].includes(STATUS[k].kind) && k !== "taunt") delete u.st[k];
  ctx.log(`${u.name} turns the tables: ${u.turn.name}.`);
  ctx.unleashed = true; runArt(ctx, u, u.turn.rules, u.turn); ctx.unleashed = false;
  u.attack = u.turn.attack; u.turned = true;
}
function pushBack(ctx, u, t) { const c = t.col + dirOf(u); if (c >= 0 && c < COLS && !unitAt(ctx.units, c, t.row)) { t.col = c; ctx.pop(t, "Pushed"); } }

// ---------- skills & ultimates ----------
const A = (ctx, u) => alliesOf(ctx.units, u), F = (ctx, u) => foesOf(ctx.units, u);
const inRange = (u, x, lo, hi) => { const m = md(u, x); return m >= lo && m <= hi; };
function pickFoe(ctx, u, lo, hi, extra = () => 0) {
  const c = F(ctx, u).filter(f => inRange(u, f, lo, hi)).map(f => ({ primary: f }));
  if (!c.length) return null;
  return [...c].sort((a, b) => extra(a.primary) - extra(b.primary) || (pickTarget(ctx.units, u, [a, b]) === a ? -1 : 1))[0].primary;
}
function bestBurstCenter(ctx, u, lo, hi) {
  const foes = F(ctx, u); let best = null;
  for (const f of foes) { if (!inRange(u, f, lo, hi)) continue; const hits = foes.filter(x => md(x, f) <= 1); if (!best || hits.length > best.hits.length || (hits.length === best.hits.length && f.hp < best.c.hp)) best = { c: f, hits }; }
  return best;
}
const fx = (ctx, recipe, u, targets) => ctx.fx.push({ recipe, from: [u.col, u.row], to: targets.map(t => [t.col, t.row]), sides: targets.map(t => t.side) });
function strike(ctx, u, t, mult, label, isSkill, o = {}) { // one hit with a hit roll; returns damage or -1 on miss
  const ch = hitChance(u, isSkill, ctx.opts.night);
  if (!rollHit(ctx, u, ch)) { ctx.pop(t, "Miss"); ctx.log(`${u.name}'s ${label} misses ${t.name} (${ch}% to hit).`); return -1; }
  return damage(ctx, u, t, mult, o);
}
// Both movement and casting query these targets. Only SKILLS can spend the action.
function skillTarget(ctx,u) {
  const first=u.variant==="a";
  switch(u.skill?.id) {
    case "shieldup":
      if (!first) return A(ctx,u).filter(a=>a!==u && md(u,a)<=3 && !has(a,"ward")).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
      return A(ctx,u).filter(a=>md(u,a)<=2 && !has(a,"ward"));
    case "duck": return first ? pickFoe(ctx,u,2,4,f=>Number(has(f,"stun"))) : bestBurstCenter(ctx,u,2,4);
    case "chorus": return first ? A(ctx,u).filter(a=>md(u,a)<=3 && !has(a,"haste")) : pickFoe(ctx,u,1,3,f=>Number(has(f,"weaken")));
    case "mimic": return pickFoe(ctx,u,1,3);
    case "claim": return first ? pickFoe(ctx,u,1,3) : F(ctx,u).filter(f=>f.col===u.col+dirOf(u));
    case "tangle": return pickFoe(ctx,u,2,4,f=>Number(has(f,first?"root":"slow")));
    case "braceup": return !has(u,"ward");
  }
}
function aimSkill(ctx,u) {
  if (!u.skill || u.scd>0 || has(u,"silence")) return null;
  if (u.skill.rules) { const rules=u.skill.rules[u.variant]; return artReady(ctx,u,rules) ? rules : null; }
  const target=skillTarget(ctx,u);
  return Array.isArray(target) && !target.length ? null : target;
}
const SKILLS = {
  shieldup(ctx, u, target) {
    if (u.variant === "a") { const g=target;
      g.forEach(a => applyStatus(ctx, u, a, "ward")); fx(ctx, "shield", u, g); ctx.log(`${u.name} raises Shield Up over everyone near him.`); return true; }
    const b=target;
    applyStatus(ctx, u, b, "ward"); applyStatus(ctx, u, u, "ward"); applyStatus(ctx, u, u, "taunt"); fx(ctx, "shield", u, [u, b]); ctx.log(`${u.name} covers ${b.name} and draws the attacks.`); return true;
  },
  duck(ctx, u, target) {
    if (u.variant === "a") { const t=target;
      fx(ctx, "duck", u, [t]); ctx.log(`${u.name} casts Duck Charm on ${t.name} (Arc, ${md(u, t)} away).`);
      if (rollHit(ctx, u, hitChance(u, true, ctx.opts.night))) applyStatus(ctx, u, t, "stun"); else { ctx.pop(t, "Miss"); ctx.log("The spell misses (night).") } return true; }
    const b=target;
    fx(ctx, "duck", u, b.hits); ctx.log(`${u.name} bursts Duck Charm around ${b.c.name}.`);
    b.hits.forEach(t => { if (rollHit(ctx, u, hitChance(u, true, ctx.opts.night))) applyStatus(ctx, u, t, "slow"); else ctx.pop(t, "Miss"); }); return true;
  },
  chorus(ctx, u, target) {
    if (u.variant === "a") { const g=target;
      g.forEach(a => applyStatus(ctx, u, a, "haste")); fx(ctx, "sparkle", u, g); ctx.log(`${u.name} sings Rousing Chorus. Allies gain Haste.`); return true; }
    const t=target;
    const hits = [t, ...F(ctx, u).filter(x => x !== t && md(x, t) <= 1)];
    fx(ctx, "scream", u, hits); ctx.log(`${u.name} heckles ${t.name}.`);
    hits.forEach(x => { if (rollHit(ctx, u, hitChance(u, true, ctx.opts.night))) { applyStatus(ctx, u, x, "weaken"); applyStatus(ctx, u, x, "slow"); } else ctx.pop(x, "Miss"); }); return true;
  },
  mimic(ctx, u, t) {
    if (u.variant === "a") { applyStatus(ctx, u, u, "ward"); fx(ctx, "crumbs", u, [u, t]); ctx.log(`${u.name} plays dead (Ward) and snaps at ${t.name}.`);
      if (rollHit(ctx, u, hitChance(u, true, ctx.opts.night))) applyStatus(ctx, u, t, "silence"); else ctx.pop(t, "Miss"); return true; }
    const att = t.attack; fx(ctx, "slash", u, [t]); ctx.log(`${u.name} impersonates ${t.name}'s ${att.name}.`);
    const d = strike(ctx, u, t, att.mult * 1.3, "Mimic", true); if (d > 0 && att.rider) applyStatus(ctx, u, t, att.rider.status); return true;
  },
  claim(ctx, u, target) {
    if (u.variant === "a") { const t=target;
      fx(ctx, "inferno", u, [t]); ctx.log(`${u.name} Claims ${t.name}'s tile.`); strike(ctx, u, t, 1.7, "Claim", true); applyStatus(ctx, u, u, "empower"); return true; }
    const col=target;
    fx(ctx, "inferno", u, col); ctx.log(`${u.name} Claims the column ahead.`); col.forEach(t => { strike(ctx, u, t, 1.6, "Claim", true); applyStatus(ctx, u, t, "slow"); }); applyStatus(ctx, u, u, "empower"); applyStatus(ctx, u, u, "ward"); return true;
  },
  tangle(ctx, u, t) {
    fx(ctx, "shuffle", u, [t]); ctx.log(`${u.name} throws a Frog Net at ${t.name}.`);
    if (rollHit(ctx, u, hitChance(u, true, ctx.opts.night))) { applyStatus(ctx, u, t, u.variant === "a" ? "root" : "slow"); if (u.variant === "a") applyStatus(ctx, u, t, "mark"); } else ctx.pop(t, "Miss"); return true; },
  braceup(ctx, u) { applyStatus(ctx, u, u, "ward"); fx(ctx, "shield", u, [u]); ctx.log(`${u.name} braces.`); return true; },
};
const ULTS = {
  pleasedont: { ok: (c, u) => F(c, u).some(f => f.row === u.row), run(ctx, u) {
    const t = F(ctx, u).filter(f => f.row === u.row); fx(ctx, "scream", u, t); ctx.log(`${u.name}: "PLEASE DON'T."`);
    t.forEach(f => { if (strike(ctx, u, f, 2, "Please Don't", true) < 0 || !f.alive) return; applyStatus(ctx, u, f, "stun"); pushBack(ctx, u, f); }); } },
  typo: { ok: (c, u) => F(c, u).filter(f => md(u, f) <= 4).length >= 2, run(ctx, u) {
    const f = F(ctx, u).filter(x => md(u, x) <= 4); let best = [f[0], f[1]];
    for (const a of f) for (const b of f) if (a.id < b.id && md(a, b) > md(best[0], best[1])) best = [a, b];
    const [a, b] = best; fx(ctx, "typo", u, [a, b]); ctx.log(`${u.name} casts Grand Typo: ${a.name} and ${b.name} trade places.`);
    [a.col, b.col] = [b.col, a.col]; [a.row, b.row] = [b.row, a.row]; for (const f of [a, b]) { applyStatus(ctx, u, f, "mark"); strike(ctx, u, f, 1.3, "Grand Typo", true); } } },
  ballad: { ok: (c, u) => F(c, u).length > 0, run(ctx, u) { const a = A(ctx, u); a.forEach(x => { applyStatus(ctx, u, x, "empower"); applyStatus(ctx, u, x, "haste"); if (x !== u) x.charge += 35; }); fx(ctx, "sparkle", u, a); ctx.log(`${u.name} performs Epic Ballad for the whole party.`); } },
  personhood: { ok: (c, u) => F(c, u).some(f => md(u, f) <= 3), run(ctx, u) {
    const t = F(ctx, u).filter(f => md(u, f) <= 3); fx(ctx, "typo", u, t); ctx.log(`${u.name} does a very convincing impression of everyone.`);
    t.forEach(f => { if (strike(ctx, u, f, 2.1, "Personhood", true) > 0) applyStatus(ctx, u, f, "weaken"); }); } },
  dragon: { ok: (c, u) => F(c, u).some(f => md(u, f) <= 3), run(ctx, u) {
    const c = pickFoe(ctx, u, 1, 3), hits = F(ctx, u).filter(f => f.row === c.row || f.col === c.col);
    fx(ctx, "dragon", u, hits); ctx.log(`${u.name} has a Dragon Moment!`); hits.forEach(f => strike(ctx, u, f, 2.6, "Dragon Moment", true)); } },
  pebbles: { ok: (c, u) => !!bestBurstCenter(c, u, 1, 4), run(ctx, u) { const b = bestBurstCenter(ctx, u, 1, 4); fx(ctx, "coins", u, b.hits); ctx.log(`${u.name} unleashes Pebble Storm.`); b.hits.forEach(f => strike(ctx, u, f, 2.0, "Pebble Storm", true)); } },
  panic: { ok: (c, u) => F(c, u).some(f => md(u, f) === 1), run(ctx, u) { const t = F(ctx, u).filter(f => md(u, f) === 1); fx(ctx, "scream", u, t); ctx.log(`${u.name} panics loudly.`); t.forEach(f => applyStatus(ctx, u, f, "weaken")); } },
  overdue: { ok: (c, u) => F(c, u).some(f => md(u, f) <= 4), run(ctx, u) {
    const t = F(ctx, u).filter(f => md(u, f) <= 4); fx(ctx, "typo", u, t); ctx.log(`${u.name} stamps everyone OVERDUE.`); t.forEach(f => { if (strike(ctx, u, f, 1.1, "Long Overdue", true) > 0) applyStatus(ctx, u, f, "silence"); }); } },
  deadline: { ok: (c, u) => F(c, u).some(f => md(u, f) <= 4), run(ctx, u) {
    const t = F(ctx, u).filter(f => md(u, f) <= 4); fx(ctx, "typo", u, t); ctx.log(`${u.name} calls the DEADLINE.`); t.forEach(f => { if (strike(ctx, u, f, 1.1, "Deadline", true) > 0) applyStatus(ctx, u, f, "mark"); }); } },
  tollhike: { ok: (c, u) => F(c, u).some(f => f.row === u.row), run(ctx, u) {
    const t = F(ctx, u).filter(f => f.row === u.row); fx(ctx, "dragon", u, t); ctx.log(`${u.name} raises the toll!`); t.forEach(f => { if (strike(ctx, u, f, 1.5, "Toll Hike", true) > 0) applyStatus(ctx, u, f, "weaken"); }); } },
};

// ---------- movement ----------
function bfs(ctx, u, goal) { // first step of the shortest path to a tile satisfying goal(col,row)
  const q = [[u.col, u.row, null]], seen = new Set([u.col + "," + u.row]);
  while (q.length) { const [c, r, first] = q.shift();
    if ((c !== u.col || r !== u.row) && goal(c, r)) return first;
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nc = c + dc, nr = r + dr, k = nc + "," + nr;
      if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS || seen.has(k) || unitAt(ctx.units, nc, nr)) continue; seen.add(k); q.push([nc, nr, first ?? [nc, nr]]); } }
  return null;
}
function readyUltimate(ctx,u) {
  return !has(u,"silence") && u.ult && u.ucd<=0 && u.gauge>=100 && (u.ult.rules ? artReady(ctx,u,u.ult.rules) : ULTS[u.ult.id]?.ok(ctx,u));
}

function chooseMove(ctx,u,hurry) {
  if (has(u,"root")) return null;
  const foes=F(ctx,u);
  if (!foes.length) return null;
  const target=pickTarget(ctx.units,u,foes.map(primary=>({primary}))).primary;
  const focus=has(target,"taunt") || (!hurry && ["flank","rush","stalk"].includes(u.move));
  const from=(col,row)=>({...u,col,row});
  const pathTo=canUse=>bfs(ctx,u,(col,row)=>canUse(from(col,row)));
  // A turn spent moving ticks cooldowns. Look ahead without rolling or changing a unit.
  const next=v=>({...v,scd:v.scd-1,ucd:v.ucd-1});
  if (u.ult && u.gauge>=100 && u.ucd<=1) {
    const step=pathTo(v=>readyUltimate(ctx,next(v)));
    if(step) return step;
  }
  if (u.skill && u.scd<=1 && !has(u,"silence")) {
    const step=pathTo(v=>aimSkill(ctx,next(v)));
    if(step) return step;
  }
  if (u.move==="stalk" && !hurry) {
    const step=pathTo(v=>behind(v,target) && shapeTargets(ctx.units,v,v.attack).some(t=>t.primary===target));
    if(step) return step;
  }
  if (focus) {
    const step=pathTo(v=>shapeTargets(ctx.units,v,v.attack).some(t=>t.primary===target));
    if(step) return step;
  }
  return pathTo(v=>shapeTargets(ctx.units,v,v.attack).length) ??
    pathTo(v=>md(v,target)<md(u,target));
}

function snapUnit(u) { return { id: u.id, col: u.col, row: u.row, hp: u.hp, maxHp: u.maxHp, alive: u.alive, gauge: Math.min(100, Math.round(u.gauge)), scd: u.scd, ucd: u.ucd, tenacity: u.tenacity, st: Object.entries(u.st).map(([k, v]) => ({ k, dur: v.dur, n: v.n })), ...(u.turned && { turned: true }) }; }

export function simulate(setup, o = {}) {
  const units = setup.units.map(u => ({ ...u, st: { ...u.st }, fresh: {} }));
  const opts = { ...setup.opts, ...o };
  const frames = []; let cur = null, tick = 0, order = 0;
  const reset = () => (cur = { log: [], fx: [], pops: [], hurt: new Set(), sparks: [] });
  reset();
  const ctx = { units, opts, seed: opts.seed ?? 1, rolls: 0, jar: 0, beats: 0, deaf: 0, lethal: !!opts.lethal, died: [], turning: [], get fx() { return cur.fx; }, get sparks() { return cur.sparks; }, log: m => cur.log.push(m), pop: (u, text, kind = "") => cur.pops.push({ id: u.id, text, kind }), get hurt() { return cur.hurt; } };
  const flush = (actor, kind, extra = {}) => { frames.push({ tick, actor: actor?.id ?? null, kind, units: units.map(snapUnit), log: cur.log, fx: cur.fx, pops: cur.pops, hurt: [...cur.hurt], ...(cur.sparks.length && { sparks: cur.sparks }), ...extra }); reset(); };
  frames.push({ tick: 0, actor: null, kind: "start", units: units.map(snapUnit), log: [], fx: [], pops: [], hurt: [] });
  // start-of-battle: head start, prep, relics, cleanse
  if (opts.headStart) units.forEach(u => (u.charge += opts.headStart[u.side] ?? 0));
  if (opts.storyGauge) { const main=units.find(u=>u.isMain); if(main) main.gauge+=25; }
  if (opts.prep) { const u = units.find(x => x.side === 0); if (u) u.gauge += 25; }
  for (const u of units) {
    if (owns(ctx, u, "bell")) { u.gauge = u.isMain ? Math.max(100, u.gauge) : u.gauge + 35; if (u.isMain) spark(ctx, "bell", u); }
    if (owns(ctx, u, "lantern")) u.lantern = true;
    if (u.side === 1 && opts.relics?.includes("lantern")) { applyStatus(ctx, null, u, "dazzle"); spark(ctx, "lantern", u); }
    if (owns(ctx, u, "umbrella")) { applyStatus(ctx, null, u, "ward"); spark(ctx, "umbrella", u); }
    if (u.isMain && owns(ctx, u, "kettle")) applyStatus(ctx, null, u, "haste");
    if (u.isMain && !u.st.ward && (owns(ctx, u, "needles") || owns(ctx, u, "receipt"))) applyStatus(ctx, null, u, "ward");
    if (owns(ctx, u, "drum")) { applyStatus(ctx, null, u, "haste"); spark(ctx, "drum", u); }
  }
  const marked = units.filter(u => u.trait);
  if (marked.length) ctx.log(`Trait · ${TRAITS[marked[0].trait].name[0]}.`);
  for (const u of marked) { ctx.pop(u, TRAITS[u.trait].name[0], "trait"); if (u.trait === "bulwark") applyStatus(ctx, null, u, "ward"); }
  for(const u of units)invokeCalling(ctx,u,"open");
  for (const h of opts.habits ?? []) if (h.habit === "side") {
    const [x, y] = h.between.map(k => units.find(u => u.side === 0 && u.key === k));
    if (x && y && md(x, y) === 1) { for (const u of [x, y]) { u.charge += h.close ? 35 : 20; ctx.pop(u, "Side by side"); } ctx.log(`${x.name} and ${y.name} start side by side.`); }
  }
  if (cur.pops.length || cur.sparks.length) flush(null, "note");
  const fastest = Math.max(...units.map(u => u.speed)), mainDead = () => units.some(u => u.isMain && !u.alive);
  let ended = null;
  while (!ended) {
    if (!units.some(u => u.side === 0 && u.alive)) { ended = "defeat"; break; }
    if (!units.some(u => u.side === 1 && u.alive)) { ended = "victory"; break; }
    tick++;
    const round = Math.floor(tick * fastest / 100), hurry = round >= HURRY;
    if (round >= STANDOFF) { ended = "standoff"; break; }
    if (hurry && !ctx.hurried) { ctx.hurried = true; cur.log.push("Hurry! Everyone steps up and gains Haste."); units.forEach(u => u.alive && applyStatus(ctx, null, u, "haste", 8)); flush(null, "note"); }
    for (const u of units.filter(x => x.alive).sort((a, b) => b.charge - a.charge || (a.id < b.id ? -1 : 1))) {
      if (!u.alive) continue;
      const rate = 1 + (has(u, "haste") ? 0.4 : 0) - (has(u, "slow") ? 0.4 : 0);
      u.charge += u.speed * rate; u.gauge += 0.25;
      if (u.charge < 100) continue;
      u.charge -= 100;
      // --- an action ---
      if (has(u, "soothe")) { const h = Math.round(u.maxHp * 0.05); u.hp = Math.min(u.maxHp, u.hp + h); ctx.pop(u, "+" + h, "heal"); }
      if (u.trait === "regrow") heal(ctx, u, Math.round(u.maxHp * .06));
      if (u.tenacity > 0) u.tenacity--;
      if (has(u, "stun")) { cur.log.push(`${u.name} is Stunned and loses the action.`); ctx.pop(u, "Stunned"); tick1(u); flush(u, "skip"); continue; }
      let kind = "wait", acted = true;
      const skill=aimSkill(ctx,u);
      const cands = shapeTargets(units, u, u.attack), pick = pickTarget(units, u, cands);
      if (readyUltimate(ctx,u)) {
        const pending = { name: u.ult.name, text: u.ult.text, vi: u.ult.vi, band: u.ult.band ?? "#e0304a", key: u.key, side: u.side, face: u.face, who: u.name };
        u.gauge = 0; u.ucd = u.ult.cd; ctx.unleashed = true; /* an ultimate never misses */ if (u.ult.rules) { ctx.log(`${u.name} unleashes ${u.ult.name}.`); runArt(ctx, u, u.ult.rules, u.ult); } else ULTS[u.ult.id].run(ctx, u); ctx.unleashed = false; kind = "ult"; ctx.ultInfo = pending;
        habit(ctx, u, "relay", (mate, close) => { mate.gauge += close ? 60 : 35; ctx.pop(mate, "Passed on"); ctx.log(`${u.name} passes the energy on to ${mate.name}.`); });
        if (u.legend) { u.gauge = LEGEND_GAUGE; ctx.pop(u, "Legend", "legend"); ctx.log(`${u.name} is a legend and is not done yet.`); }
        if (owns(ctx, u, "ticket")) { u.charge = Math.max(100, u.charge); applyStatus(ctx, null, u, "haste"); spark(ctx, "ticket", u); }
        if (owns(ctx, u, "umbrella")) for (const x of A(ctx, u)) { applyStatus(ctx, null, x, "ward"); spark(ctx, "umbrella", x); }
        if (u.branch) {
          pending.branch = u.branch.name;
          pending.branchIndex = u.branchIndex;
        }
      } else if (skill && u.side === 1 && opts.relics?.includes("earplugs") && ctx.deaf < 3) {
        ctx.deaf++; u.scd = u.skill.cd; kind = "skill"; ctx.pop(u, "Not heard"); ctx.log(`Nobody hears ${u.name}'s ${u.skill.name}.`); spark(ctx, "earplugs", u);
      } else if (skill) { if (u.skill.rules) { ctx.log(`${u.name} uses ${u.skill.name}.`); runArt(ctx, u, skill, u.skill); } else SKILLS[u.skill.id](ctx,u,skill); u.scd = u.skill.cd; kind = "skill"; }
      else if (pick && u.move === "kite" && !hurry && md(u, nearestFoe(ctx, u)) === 1 && attackRange(u.attack).max > 1 && stepAway(ctx, u)) kind = "move";
      else if (pick) { // normal attack
        const ch = hitChance(u, false, opts.night), t = pick.primary; fx(ctx, u.attack.effect ?? (u.side ? "foehit" : "slash"), u, pick.hits.map(h => h.u));
        cur.log.push(`${u.name} uses ${u.attack.name} on ${t.name} (${why(u)}).`);
        for (const h of pick.hits) { if (!h.u.alive) continue;
          if (!rollHit(ctx, u, ch)) { ctx.pop(h.u, "Miss"); cur.log.push(`${u.name} misses ${h.u.name} (${ch}%).`); continue; }
          const d = damage(ctx, u, h.u, u.attack.mult, { w: h.w });
          if (d > 0 && h.u.alive && !has(u, "silence")) { if (u.attack.rider) applyStatus(ctx, u, h.u, u.attack.rider.status); if (u.attack.push) pushBack(ctx, u, h.u); } }
        kind = "attack";
        if (u.move === "hitrun" && !hurry && u.alive && F(ctx, u).length && md(u, nearestFoe(ctx, u)) === 1) stepAway(ctx, u);
      } else {
        const step=chooseMove(ctx,u,hurry);
        if (step) {
          [u.col,u.row]=step;
          cur.log.push(`${u.name} moves to column ${u.col+1}, row ${u.row+1}.`);
          kind="move";
        } else {
          const t=foesOf(units,u).filter(f=>md(u,f)===1).sort((a,b)=>a.hp-b.hp)[0];
          if(t) {
            fx(ctx,"slash",u,[t]); cur.log.push(`${u.name} Scuffles with ${t.name}.`);
            damage(ctx,u,t,.5); kind="attack";
          } else cur.log.push(`${u.name} waits (${has(u,"root")?"Rooted":"path blocked"}).`);
        }
      }
      if (kind !== "skip") { if (u.scd > 0) u.scd--; if (u.ucd > 0) u.ucd--; }
      invokeCalling(ctx,u,kind);
      if (owns(ctx, u, "drum") && ++ctx.beats % 4 === 0) for (const x of A(ctx, u)) { x.charge += 25; spark(ctx, "drum", x); }
      tick1(u);
      flush(u, kind, { ...(ctx.ultInfo && { ult: ctx.ultInfo }), ...(u.turned && { attack: u.attack.name }) }); ctx.ultInfo = null;
      if (ctx.lethal && mainDead()) { ended = "mainDied"; break; }
      if (!units.some(x => x.side === 0 && x.alive) || !units.some(x => x.side === 1 && x.alive)) break;
      for (const b of ctx.turning.splice(0)) if (b.alive) {
        turnTables(ctx, b); const { name, text, vi, quote } = b.turn;
        flush(b, "turn", { turn: { name, text, vi, quote, key: b.key, side: b.side, who: b.name } });
      }
      if (ctx.lethal && mainDead()) { ended = "mainDied"; break; }
      if (!units.some(x => x.side === 0 && x.alive)) break;
    }
  }
  const text = { victory: "The foes are Flustered. Victory!", defeat: ctx.lethal ? "The party falls." : "The party is Humiliated. Nobody is dead; they are just embarrassed.", standoff: "Time runs out. It is a Standoff.", mainDied: "The Main has fallen. The Journey ends." }[ended];
  cur.log.push(text); flush(null, "end");
  return { frames, result: ended, ticks: tick, units, died: ctx.died };
}
function tick1(u) { tick(u); }
function nearestFoe(ctx, u) { return [...foesOf(ctx.units, u)].sort((a, b) => md(u, a) - md(u, b))[0] ?? u; }
function stepAway(ctx, u) { if (has(u, "root")) return false; const near = nearestFoe(ctx, u); const s = bfs(ctx, u, (c, r) => md({ col: c, row: r }, near) > md(u, near)); if (!s) return false; u.col = s[0]; u.row = s[1]; ctx.log(`${u.name} backs off to keep range.`); return true; }

// What the player sees on setup: first target and the text describing the unit's best action.
export function firstTargets(setup) {
  const out = {};
  for (const u of setup.units) { if (u.side !== 0) continue;
    const c = shapeTargets(setup.units, u, u.attack), p = pickTarget(setup.units, u, c);
    out[u.id] = p ? { name: p.primary.name, id: p.primary.id, why: why(u), hits: p.hits.map(h => h.u.id) } : null; }
  return out;
}
// Who each foe is after from where it stands: `now` when it can already strike, otherwise the hero it will walk towards.
export function foeAims(setup) {
  return setup.units.filter(u => u.side === 1).map(u => {
    const near = pickTarget(setup.units, u, shapeTargets(setup.units, u, u.attack));
    const far = near ?? pickTarget(setup.units, u, foesOf(setup.units, u).map(primary => ({ primary })));
    return { from: u.id, to: far.primary.id, now: !!near };
  });
}
export function rangeTiles(setup, u) { // tiles the unit's normal attack could target from where it stands
  const t = new Set(); const foes = setup.units.filter(x => x.side !== u.side);
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { const probe = { ...u, col: c, row: r }; /* distance from the unit */
    const { min, max } = attackRange(u.attack), m = Math.abs(c - u.col) + Math.abs(r - u.row);
    if (u.attack.shape === "touch" && m === 1) t.add(c + "," + r);
    else if (u.attack.shape === "line" && r === u.row && (c - u.col) * dirOf(u) >= min && (c - u.col) * dirOf(u) <= max) t.add(c + "," + r);
    else if (u.attack.shape === "pole" && (c === u.col || r === u.row) && m >= min && m <= max) t.add(c + "," + r);
    else if (["arc", "burst"].includes(u.attack.shape) && m >= min && m <= max) t.add(c + "," + r);
    else if (u.attack.shape === "sweep" && c === u.col + dirOf(u)) t.add(c + "," + r); }
  return t;
}
