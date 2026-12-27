import { forteOf } from "./content/fortes.js";
import { callOut, pips } from "./forte-ui.js";
import { flourish, shapes, signatures, signatureOf, splash, lookOf, advancedArt, cutout } from "./ultimate.js";
import { icon } from "./icons.js";
import { pacing, HURRY } from "./engine/pace.js";
// 2.5D battle stage: projected 6x3 field, chibi sprites, turn camera, banner, ultimate cut-ins, replay of the sim's event log.
import { CLASSES, STATUS, CHARACTERS, FOES } from "./data.js";
import { MARKS } from "./content/traits.js";
import { popVi } from "./content/vi/pops.js";
import { WORDS } from "./content/vi/words.js";
import { bark } from "./content/barks.js";
import { moveSound, sfx } from "./audio.js";
import { paintFloor, ambience, confetti } from "./scene.js";
import { createFx } from "./fx.js";
import { aimMove, HEAVY, moveOf } from "./movefx.js";
import { ACTS, arrive, reactionTo, TRAILS, TRAVELS } from "./acts.js";
import { kw, label } from "./kw.js";
import { RELICS } from "./content/relics.js";
import { relicBurst } from "./relic-fx.js";
import { showCrew } from "./crew.js";

// Two shapes of the same field: wide, and tall for a phone held upright, where fighters are drawn about twice as large.
const SHAPES = {
  wide:{ w:1000, h:520, top:240, row:92, near:.76, grow:.12, col:152, size:.84, boss:1.13, head:135, foot:50, side:92 },
  tall:{ w:640, h:690, top:196, row:189, near:.92, grow:.05, col:101, size:.94, boss:1.16, head:143, foot:74, side:62 },
};
let G = SHAPES.wide;
export let SW = G.w, SH = G.h;
const tall = () => G === SHAPES.tall;
function shapeField() { G = innerWidth < 560 ? SHAPES.tall : SHAPES.wide; SW = G.w; SH = G.h; }
export const rowY = v => G.top + v * G.row;
// On the upright field a name hangs under its fighter, right above the row below, so the upper rows are drawn last: no hat hides a name.
const layer = row => 10 + (tall() ? 2 - row : row) * 3;
const rowS = v => G.near + v * G.grow;
export const colX = (c, v) => SW / 2 + (c - 3) * G.col * rowS(v);
export const project = (col, row) => ({ x: colX(col + 0.5, row), y: rowY(row) + 34, s: rowS(row) });
const posed = Object.keys(CHARACTERS).filter(k=>CHARACTERS[k].sprite);
export const sprite = (key, pose = "idle") => `media/founders/${key}-${pose}.webp`;
const atlas = ["brawler","slinger","clerk","netter","brute","toad","mimic","piglet","troll","inspector","wick","journeyman"];
export function token(key, size = "100%", branch) {
  if(branch===0 || branch===1) return `<img class="token recruit" src="${advancedArt(key,branch)}" style="height:${size}" alt="" draggable="false">`;
  if (FOES[key]?.look) return token(lookOf(key),size).replace('class="token','class="token newsprint');
  const portrait=CHARACTERS[key]?.sprite ? sprite(key) : CHARACTERS[key]?.portrait;
  if (portrait) return `<img class="token recruit" src="${portrait}" style="height:${size}" alt="">`;
  if (FOES[key]?.art) return `<img class="token recruit foeart" src="media/foes/${key}.webp" style="height:${size}" alt="">`;
  const i = atlas.indexOf(key);
  return `<span class="token ${key}" style="height:${size};background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`;
}
export const preload = () => posed.forEach(k => ["idle", "wind", "strike", "hurt"].forEach(p => { new Image().src = sprite(k, p); }));
// Foe pictures and their ultimates are fetched while the party is still walking towards them.
const fetched=new Set();
export function preloadFoes(keys) {
  for(const k of keys) for(const src of [token(k).match(/src="([^"]+)"/)?.[1],signatures[k] && splash(k)])
    if(src && !fetched.has(src)) { fetched.add(src); new Image().src=src; }
}
// Large backgrounds, fetched one step before they are shown so a slow connection does not reveal an empty map.
const scenery={
  town:()=>new URL("./media/town.webp",import.meta.url).href, marsh:()=>new URL("./marsh.webp",import.meta.url).href,
  delve:()=>new URL("./media/delve.webp",import.meta.url).href, dusk:()=>new URL("./media/dusk.webp",import.meta.url).href,
  cast:()=>new URL("./cast.webp",import.meta.url).href
};
export function preloadScenes(...names) {
  return Promise.all(names.map(n=>scenery[n]()).filter(src=>!fetched.has(src)).map(src=>new Promise(done=>{
    fetched.add(src);
    const image=new Image(); image.onload=image.onerror=done; image.src=src;
  })));
}
export const art = key => `media/${key}.webp`;

export function tilesSvg(sel = new Set(), drop = new Set(), range = new Set()) {
  shapeField(); let out = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    const v0 = r - 0.5, v1 = r + 0.5, p = [[colX(c, v0), rowY(v0) + 34], [colX(c + 1, v0), rowY(v0) + 34], [colX(c + 1, v1), rowY(v1) + 34], [colX(c, v1), rowY(v1) + 34]].map(q => q.join(",")).join(" ");
    const k = c + "," + r;
    out += `<polygon class="tile ${c < 3 ? "pt" : "et"} ${(c + r) % 2 ? "alt" : ""} ${c === 3 ? "mid" : ""} ${drop.has(k) ? "drop" : ""} ${range.has(k) ? "range" : ""}" points="${p}" data-act="tile" data-c="${c}" data-r="${r}"/>`;
  }
  return `<svg class="tiles" viewBox="0 0 ${SW} ${SH}" preserveAspectRatio="none">${out}</svg>`;
}
const figureHeight=(u,p)=>150*p.s*(u.big?G.size*1.75:u.boss?G.boss:G.size);
function unitHtml(u) {
  const p = project(u.col, u.row), h = figureHeight(u,p);
  const body = u.sprite && !u.branch ? `<img class="sp" src="${sprite(u.key)}" style="height:${h}px" alt="${u.name}" draggable="false">`
    : token(u.key, h + "px", u.branchIndex);
  return `<div class="u ${u.side ? "foe" : "ally"} ${u.boss?"boss":""} ${u.branch?"ascended":""} ${u.legend?"legendary":""} ${u.alive === false ? "dead" : ""}" id="u-${u.id}" data-act="unit" data-id="${u.id}" style="left:${p.x}px;top:${p.y}px;z-index:${layer(u.row) + (u.alive === false ? -1 : 0)};--s:${p.s}">
    <div class="mark">▼</div>${u.threat?`<div class="threat ${u.threat.hot?"hot":""}" aria-hidden="true">⚠ ${u.threat.n}</div>`:""}<div class="shadow"></div>${u.branch?`<div class="aura" style="--glow:${CLASSES[u.cls].color}"></div>`:""}<div class="fig">${body}</div>
    <div class="nm ${u.name.length>16?"long":""}"><span class="cls" style="background:${CLASSES[u.cls].color}">${CLASSES[u.cls].glyph}</span>${u.trait?`<i class="trait-tag">${MARKS[u.trait].mark}</i>`:""}${u.name}${u.isMain ? `<span class="lead">\u00a0★</span>` : ""}</div>
    ${u.forte?.need?`<div class="pips" aria-hidden="true">${pips(0,u.forte.need)}</div>`:""}<div class="bar ${u.turn?"halved":""}"><i style="width:${(u.hp / u.maxHp) * 100}%"></i></div><div class="gauge ${u.side && u.skill?"trick":""}"><i style="width:${gaugeOf(u,u)}%"></i></div></div>`;
}
// Foes without an ultimate show how close their skill is instead.
const gaugeOf=(unit,now)=>unit.side && unit.skill ? Math.round((1-Math.min(1,now.scd/unit.skill.cd))*100) : now.gauge ?? 0;
function statusBadge(t, detail=false) {
  const status=STATUS[t.k]??{name:"Tenacity",kind:"buff"};
  const stacks=t.n>1?` ×${t.n}`:"";
  const name=label(status.name), title=`${name}${stacks} · ${t.dur}`;
  return `<span class="condition ${status.kind} ${detail?"kw":""}" title="${title}" aria-label="${title}"
    ${detail?`data-kw="${status.name}" role="button" tabindex="0"`:""}>${icon(t.k)}${detail?name+stacks:""}<small>${t.dur}</small></span>`;
}

// Curved lines on the ground from each foe to the hero it is after. Solid: can strike now. Dashed: still walking.
export function aimsSvg(units,aims) {
  const at=id=>{const u=units.find(x=>x.id===id); return project(u.col,u.row);};
  return `<svg class="aims" viewBox="0 0 ${SW} ${SH}" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="aimhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z"/></marker></defs>${aims.map(({from,to,now})=>{
    const a=at(from), b=at(to), lift=26+Math.abs(a.x-b.x)*.1;
    return `<path class="${now?"now":"soon"}" marker-end="url(#aimhead)" d="M${a.x-24} ${a.y} Q${(a.x+b.x)/2} ${(a.y+b.y)/2-lift} ${b.x+34} ${b.y}"/>`;
  }).join("")}</svg>`;
}
export function stageHtml(units, { tiles = "", id = "stage" } = {}) {
  shapeField();
  for (const u of units) if(u.ult && signatures[u.key]) new Image().src=splash(u.key,u.branchIndex);
  return `<div class="stagebox ${tall()?"tall":""}" id="${id}box"><div class="stage" id="${id}" style="width:${SW}px;height:${SH}px">
    <div class="bg far"><svg viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 220 Q150 120 300 200 T620 170 T1000 210 V300 H0Z" fill="#2c4a56"/></svg></div>
    <div class="bg near"><svg viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 250 Q200 170 420 240 T800 215 T1000 245 V300 H0Z" fill="#26402f"/><g fill="#1c3024"><path d="M70 230 l14 -46 l14 46z"/><path d="M180 240 l12 -38 l12 38z"/><path d="M830 220 l16 -50 l16 50z"/><path d="M930 238 l12 -40 l12 40z"/></g></svg></div>
    <div class="cam" id="cam"><canvas class="floor" width="${SW}" height="${SH}" aria-hidden="true"></canvas>${tiles}<div class="units" id="units">${units.map(unitHtml).join("")}</div><div id="conditions"></div><canvas class="fxc" id="fxc" width="${SW}" height="${SH}"></canvas></div>
    <canvas class="air" width="${SW}" height="${SH}" aria-hidden="true"></canvas><div class="night-veil"></div></div><div class="hurry" aria-hidden="true"></div><div class="banner" id="banner"></div><div class="cutin" id="cutin"></div></div>`;
}
// True when the screen has been turned and the field on show was built for the other shape.
export const turned = () => !!document.querySelector(".stagebox") && (innerWidth < 560) !== tall();
// Rebuilds the field in place for the new shape. Fighters, effects and the fight itself are left alone.
function reshape() {
  const tiles=document.createElement("template"); tiles.innerHTML=tilesSvg(); // also switches G
  const box=document.querySelector(".stagebox"), st=box.querySelector(".stage");
  box.classList.toggle("tall",tall());
  st.style.width=SW+"px"; st.style.height=SH+"px";
  box.querySelectorAll("canvas.floor,canvas.fxc,canvas.air").forEach(c=>{c.width=SW;c.height=SH;});
  box.querySelector(".tiles")?.replaceWith(tiles.content.firstChild);
  const scale=box.clientWidth/SW; st.style.transform=`scale(${scale})`; box.style.height=SH*scale+"px";
  paintFloor(box.querySelector(".floor")); box.scrollIntoView({block:"nearest"});
}
export function fitStage(box) { const st = box.querySelector(".stage"), f = () => { const k = box.clientWidth / SW; st.style.transform = `scale(${k})`; box.style.height = SH * k + "px"; }; f(); new ResizeObserver(f).observe(box); paintFloor(box.querySelector(".floor")); if(!matchMedia("(prefers-reduced-motion: reduce)").matches) ambience(box.querySelector(".air")); }

// ---- replay ----
// Pauses at 1x, in milliseconds: before an action and after it. Walking is brisk, blows get room.
const PACE={forte:[230,430],move:[190,340],wait:[190,340],skip:[380,420],attack:[430,330],skill:[480,400],ult:[260,620],turn:[260,760]};
const sleep = ms => new Promise(r => setTimeout(r, ms));
export class Replay {
  // The speed the player chose, times the pace of the moment. Skipping (0) stays 0.
  get speed() { return this.chosen*(this.hurry??1); }
  set speed(v) { this.chosen=v; }
  constructor(app) { Object.assign(this, { app, speed: 1, paused: false, cancel: false, skipCut: false, seenCut:new Set() }); }
  setCam(s, x, y) {
    const cam = document.getElementById("cam"); if (!cam) return;
    if (!this.settings.camera || this.reduced) { cam.style.transform = ""; return; }
    // Frame every living unit, including overhead statuses and the lowest HP bar.
    const live=[...cam.querySelectorAll(".u:not(.dead)")];
    const xs=live.map(e=>parseFloat(e.style.left)), ys=live.map(e=>parseFloat(e.style.top));
    const left=Math.min(...xs)-G.side, right=Math.max(...xs)+G.side;
    const top=Math.min(...ys)-G.head-61, bottom=Math.max(...ys)+G.foot;
    s=Math.max(1,Math.min(s,SW/(right-left),SH/(bottom-top)));
    // Look at the actor as far as everyone still fits.
    const within=(want,low,high)=>low>high?(low+high)/2:Math.max(low,Math.min(high,want));
    // Pan no further than the edge of the field, unless someone would be cut off.
    const dx=within(within(SW/2-x*s,SW-SW*s-40,40),-left*s,SW-right*s);
    const dy=within(within(SH/2-y*s,SH-SH*s,0),-top*s,SH-bottom*s);
    cam.style.transform=`translate(${dx}px,${dy}px) scale(${s})`;
    document.querySelector(".bg.far").style.transform = `scale(${1 + (s - 1) * 0.25}) translateX(${(SW / 2 - x) * (s - 1) * 0.1}px)`;
    document.querySelector(".bg.near").style.transform = `scale(${1 + (s - 1) * 0.55}) translateX(${(SW / 2 - x) * (s - 1) * 0.25}px)`;
  }
  // Called between actions only, so a turn never happens in the middle of a blow.
  refit() {
    if(!turned() || !this.shown) return;
    reshape(); this.apply(this.shown,this.units); this.setCam(1,SW/2,SH/2);
  }
  async waitUnpaused() { this.refit(); while (this.paused && !this.cancel) { await sleep(80); this.refit(); } }
  apply(fr, units) {
    this.shown=fr;
    fr.units.forEach(s => { const e = document.getElementById("u-" + s.id); if (!e) return; const p = project(s.col, s.row); e.style.left = p.x + "px"; e.style.top = p.y + "px"; e.style.zIndex = layer(s.row); e.style.setProperty("--s", p.s);
      const unit=units.find(u=>u.id===s.id);
      const fig=e.querySelector(".fig>*");
      const height=figureHeight(unit,p);
      fig.style.height=height+"px";
      e.classList.toggle("dead", !s.alive); e.classList.toggle("turned", !!s.turned); e.classList.toggle("veiled",s.st.some(x=>x.k==="veil")); if(s.tally) e.querySelector(".pips").innerHTML=pips(...s.tally); e.querySelector(".bar i").style.width = (s.hp / s.maxHp) * 100 + "%"; e.querySelector(".gauge i").style.width = gaugeOf(unit,s) + "%"; if(unit.side && unit.skill) e.classList.toggle("primed", s.alive && !s.scd && !s.st.some(x=>x.k==="silence"));
    });
    const panel=document.getElementById("conditions");
    const legend=document.getElementById("status-list");
    let icons="",rows="";
    for(const u of fr.units){
      const effects=[...u.st];
      if(u.tenacity>0)effects.push({k:"tenacity",dur:u.tenacity});
      if(!u.alive || !effects.length) continue;
      const p=project(u.col,u.row), name=units.find(unit=>unit.id===u.id).name;
      // On the tall field the space over a head belongs to the name in the row above, so badges sit at the feet.
      icons+=`<div class="sts" data-owner="${u.id}" style="left:${p.x}px;top:${tall()?p.y-20:p.y-G.head*p.s-28}px">${effects.map(t=>statusBadge(t)).join("")}</div>`;
      rows+=`<div><b>${name}</b>${effects.map(t=>statusBadge(t,true)).join("")}</div>`;
    }
    if(panel.innerHTML!==icons) panel.innerHTML=icons;
    if(legend?.classList.contains("crew")) showCrew(legend,fr,units,statusBadge,gaugeOf);
    else if(legend && legend.innerHTML!==rows) legend.innerHTML=rows;
  }
  pose(id, key, pose, ms = 0) { const im = document.querySelector(`#u-${id} .sp`); if (!im || !key) return; im.src = sprite(key, pose); if (ms) setTimeout(() => (im.src = sprite(key, "idle")), ms); }
  // Relics at work: a full show the first time each one acts in a battle, a quick nod afterwards.
  relics(fr, field) {
    const later={}; let queue=0;
    for(const {id,unit} of fr.sparks??[]) {
      const chip=document.querySelector(`.relicbar [data-relic="${id}"]`);
      if(chip) { chip.classList.add("used"); if(!this.reduced) chip.animate([{scale:"1"},{scale:"1.45",filter:"brightness(1.7)",offset:.3},{scale:"1"}],{duration:520/this.speed}); }
      const s=fr.units.find(u=>u.id===unit), p=project(s.col,s.row), big=!this.shownRelics.has(id);
      const nth=later[unit]=(later[unit]??-1)+1; this.shownRelics.add(id);
      if(big) sfx("magic");
      const wait=big?queue++*480/this.speed:0, show=()=>relicBurst(field,id,Math.max(big?120:50,Math.min(SW-(big?120:50),p.x+nth*46)),Math.max(big?105:60,p.y-(big?150:128)*p.s),{big,speed:this.speed,still:this.reduced,name:label(RELICS[id].name)});
      if(wait) setTimeout(()=>field.isConnected && show(),wait); else show();
    }
    // First appearances get a moment of their own before the fight goes on.
    this.relicPause=queue ? (queue-1)*480+380 : 0;
  }
  // A shout over a fighter's head. Purely decorative.
  say(id, kind, n, chance=1) {
    const unit=this.units?.find(u=>u.id===id), el=document.getElementById("u-"+id);
    if(!unit || !el || !this.speed || Math.random()>chance) return;
    const text=bark(kind,unit.key,unit.side,n,this.settings.lang);
    if(!text) return;
    document.querySelectorAll(".shout").forEach(b=>b.remove());
    const bubble=document.createElement("div");
    bubble.className="shout "+(unit.side?"foe":"ally"); bubble.textContent=text; bubble.setAttribute("aria-hidden","true");
    // Keep the bubble inside the stage: it hangs towards the middle of the field.
    const edge=tall()?172:160;
    bubble.style.left=Math.max(edge,Math.min(SW-edge,parseFloat(el.style.left)))+"px";
    bubble.style.top=Math.max(74,parseFloat(el.style.top)-(unit.boss||unit.big?205:158)*rowS((parseFloat(el.style.top)-34-G.top)/G.row))+"px";
    document.getElementById("units").append(bubble);
    // The name of the action is shown along the top edge, and the camera may cut off the sides: a shout stays clear of both.
    const tuck=()=>{
      const box=document.getElementById("stagebox")?.getBoundingClientRect(), units=document.getElementById("units"), at=bubble.getBoundingClientRect();
      const k=units?.offsetWidth ? units.getBoundingClientRect().width/units.offsetWidth : 0;
      if(!box || !k) return;
      // The bubble pops up from half its size, so measure from its middle.
      const w=bubble.offsetWidth*k/2+6, h=bubble.offsetHeight*k/2, x=(at.left+at.right)/2, y=(at.top+at.bottom)/2;
      const name=document.getElementById("banner")?.getBoundingClientRect();
      const under=Math.max(box.top+42,name?.height ? name.bottom+4 : 0)-(y-h), aside=Math.max(box.left+w,Math.min(box.right-w,x))-x;
      if(under>0) bubble.style.top=parseFloat(bubble.style.top)+under/k+"px";
      if(aside) bubble.style.left=parseFloat(bubble.style.left)+aside/k+"px";
    };
    tuck(); for(const ms of [240,640]) setTimeout(tuck,ms/this.speed);
    setTimeout(()=>bubble.remove(),2300/this.speed);
  }
  // A beaten foe leaves the way comedy villains do: over the horizon, with a twinkle.
  launch(id) {
    const el=document.getElementById("u-"+id);
    if(!el || this.reduced || !this.speed) return;
    const out=el.classList.contains("foe")?1:-1, ms=950/this.speed;
    el.animate([{opacity:1},{opacity:1,offset:.9},{opacity:0}],{duration:ms});
    const x=out>0?SW-60-parseFloat(el.style.left):60-parseFloat(el.style.left), y=70-parseFloat(el.style.top);
    el.querySelector(".fig").animate([{translate:"0 0",rotate:"0deg",scale:"1"},{translate:`${x*.55}px ${y*.8}px`,rotate:`${out*420}deg`,scale:".6",offset:.55},{translate:`${x}px ${y}px`,rotate:`${out*900}deg`,scale:".06"}],{duration:ms,easing:"cubic-bezier(.2,.6,.5,1)"});
    const star=document.createElement("div");
    star.className="twinkle"; star.textContent="✦"; star.style.left=parseFloat(el.style.left)+x+"px"; star.style.top="60px"; star.style.animationDelay=ms*.86+"ms";
    document.getElementById("units").append(star); setTimeout(()=>star.remove(),ms+700);
  }
  async cheer(units) {
    const party=units.filter(u=>!u.side && u.alive);
    confetti(document.getElementById("stagebox")); sfx("win");
    if(party.length) this.say(party[0].id,"cheer",units.length+party[0].hp);
    for(const [i,u] of party.entries()) document.querySelector(`#u-${u.id} .fig`)?.animate(
      [{translate:"0 0"},{translate:"0 -46px",rotate:"-7deg"},{translate:"0 0",scale:"1.08 .9"},{translate:"0 -30px",rotate:"7deg"},{translate:"0 0"}],{duration:820,delay:i*110,iterations:2,easing:"ease-in-out"});
    await sleep(1900/this.speed);
  }
  // The field scene of an ultimate: lights down, power up, one great blow, and a tally of what it did.
  async unleash(fx, fr, actor, hit) {
    const effect=fr.fx[0], stage=document.getElementById("stage"), [tint]=signatureOf(actor.key,actor.branchIndex).slice(2);
    const at=([c,r])=>project(c,r), from=at(effect.from), dir=actor.side?-1:1, foes=[], allies=[];
    effect.to.forEach((tile,i)=>(effect.sides[i]===actor.side?allies:foes).push(at(tile)));
    const el=document.getElementById("u-"+actor.id), figure=el?.querySelector(".fig");
    stage?.style.setProperty("--ult","#"+tint); stage?.classList.add("unleashed"); el?.classList.add("caster");
    this.setCam(1,SW/2,SH/2); this.pose(actor.id,actor.key,"wind"); sfx("charge");
    const motion=this.reduced||!figure?null:figure.animate([
      {translate:"0",scale:"1"},{offset:.3,translate:"0 6px",scale:"1.12 .9"},{offset:.5,translate:`${dir*10}px -34px`,scale:"1.2"},
      {offset:.58,translate:`${dir*30}px -8px`,scale:"1.26 1.12",rotate:`${dir*8}deg`},{translate:"0",scale:"1",rotate:"0deg"}],{duration:1000,easing:"linear"});
    motion?.pause();
    await fx.ultimate({key:actor.key,branch:actor.branchIndex,from,foes,allies,dir},this,
      ()=>{this.pose(actor.id,actor.key,"strike");sfx("swing");},()=>{hit(); this.quake(stage); if(fr.pops) this.tally(stage,fr);},motion);
    motion?.cancel(); this.pose(actor.id,actor.key,"idle");
    stage?.classList.remove("unleashed"); el?.classList.remove("caster");
  }
  quake(stage) {
    if(!stage || this.reduced || !this.speed) return;
    const flash=document.createElement("div"); flash.className="ultflash"; stage.append(flash); setTimeout(()=>flash.remove(),420/this.speed);
    this.jolt(1);
  }
  jolt(force) {
    if(!this.settings.camera || this.reduced || !this.speed) return;
    const jolt=[[0,0],[-15,9],[13,-11],[-10,-7],[9,8],[-5,4],[3,-2],[0,0]].map(([x,y])=>({translate:`${x*force}px ${y*force}px`}));
    document.getElementById("cam")?.animate(jolt,{duration:520/this.speed,easing:"ease-out"});
  }
  // The sum of the damage and healing, so the weight of the move is plain at a glance.
  tally(stage, fr) {
    if(!stage || !this.speed) return;
    const sum=kind=>fr.pops.filter(p=>p.kind===kind).reduce((n,p)=>n+Math.abs(parseInt(p.text))||n,0), dealt=sum("dmg"), healed=sum("heal");
    if(!dealt && !healed) return;
    const vi=this.settings.lang==="vi", box=document.createElement("div"); box.className="tally"; box.setAttribute("aria-hidden","true");
    box.innerHTML=(dealt?`<b>${dealt}</b><span>${vi?"sát thương":"damage"}</span>`:"")+(healed?`<b class="good">+${healed}</b><span>${vi?"máu":"HP"}</span>`:"");
    stage.append(box); setTimeout(()=>box.remove(),1500/this.speed);
  }
  // The preview on the setup screen: the same scene against whoever stands there, with nobody hurt.
  async showcase(ult, units, caster) {
    await this.cutIn(ult,"full");
    const canvas=document.getElementById("fxc"); if(!canvas || this.cancel) return;
    const others=units.filter(u=>u!==caster), foes=others.filter(u=>u.side!==caster.side), helps=!ult.rules || ult.rules.some(r=>["team","others"].includes(r.who));
    const helpOnly=ult.id==="ballad" || ult.rules?.every(r=>["team","others","self"].includes(r.who)), to=[...(helpOnly?[]:foes),...(helps && ult.id!=="pebbles"?others.filter(u=>u.side===caster.side):[])];
    await this.unleash(createFx(canvas,()=>[0,0],this.reduced),{fx:[{from:[caster.col,caster.row],to:to.map(u=>[u.col,u.row]),sides:to.map(u=>u.side)}]},caster,()=>{});
  }
  async cutIn(ult, mode) {
    const el = document.getElementById("cutin"); if (!el || mode === "off" || this.speed === 0) return;
    const seen=ult.key+(ult.quote?":turn":""), vi=this.settings.lang==="vi"; // a boss's turn and its ultimate are two different scenes
    const short = mode==="short" || (mode==="first" && this.seenCut.has(seen));
    this.seenCut.add(seen);
    const duration=(short?800:2000)/(this.speed || 1);
    const enemy=ult.side===1;
    sfx("ult");
    const [motion,,color]=signatureOf(ult.key,ult.branchIndex);
    el.style.setProperty("--light","#"+color);
    el.style.setProperty("--length",duration+"ms");
    el.innerHTML=`<div class="echo-art" style="background-image:url('${splash(ult.key,ult.branchIndex)}')"></div><div class="speed" aria-hidden="true"></div>
      <svg class="crest" viewBox="-13 -13 26 26" aria-hidden="true"><path d="${shapes[signatureOf(ult.key,ult.branchIndex)[1]]}"/></svg>
      <div class="burst-art ${lookOf(ult.key)!==ult.key?"printed":""} ${cutout(ult.key)?"cutout":""}"><img src="${splash(ult.key,ult.branchIndex)}" alt="${ult.who}"></div><div class="edge" aria-hidden="true"></div>
      <canvas width="1000" height="520" aria-hidden="true"></canvas>
      <div class="legend"><span>${ult.quote?(vi?"Trở mặt! ":"The tables turn! "):""}${ult.who}</span><strong>${ult.name.split(" ").map((w,i)=>`<i style="--i:${i}">${w}</i>`).join(" ")}</strong>${ult.branch?`<em class="rank">♛ ${ult.branch[this.settings.lang==="vi"?1:0]}</em>`:""}${ult.quote?`<q>${ult.quote[vi?1:0]}</q>`:""}<div>${kw(this.settings.lang==="vi" ? ult.vi ?? WORDS[ult.text] ?? ult.text : ult.text)}</div></div>
      <span class="dismiss">${this.settings.lang==="vi"?"Chạm để bỏ qua":"Tap to skip"}</span>`;
    el.className=`cutin on ${ult.quote?"turning":""} ${enemy?"enemy":"ally"} ${motion} ${this.reduced?"rm":""}`;
    const paint=this.reduced?null:flourish(el.querySelector("canvas"),ult.key,ult.branchIndex);
    this.skipCut=false;
    let elapsed=0,prev=performance.now();
    while(elapsed<duration && !this.skipCut && !this.cancel && el.isConnected){
      const now=await new Promise(requestAnimationFrame);
      if(!this.paused) {
        elapsed+=Math.max(0,now-prev);
        paint?.(Math.min(1,elapsed/duration));
      }
      el.classList.toggle("paused",this.paused);
      this.refit(); // the blow has not started yet, so the field may still change shape
      prev=now;
    }
    el.className="cutin"; el.replaceChildren();
  }
  async play(frames, units, ctx) {
    const field = document.getElementById("units"), banner = document.getElementById("banner");
    const fx = createFx(document.getElementById("fxc"), ([c, r]) => { const p = project(c, r); return [p.x, p.y - 60 * p.s]; }, this.reduced);
    const vi=this.settings.lang==="vi", word=text=>vi?popVi(text):text;
    this.units=units; this.shownRelics=new Set();
    const called=new Set(); let turn=frames.length, down=new Set(units.filter(u=>!u.hp).map(u=>u.id));
    this.seenCut = new Set(); const byId = Object.fromEntries(units.map(u => [u.id, u]));
    const pace=pacing(frames,units), stage=field.closest(".stagebox"), note=stage?.querySelector(".hurry"); if(note) note.textContent=vi?"⏩ Dọn nốt":"⏩ Mopping up";
    for (const [at,fr] of frames.entries()) {
      if (this.cancel) return;
      this.hurry=this.settings.mopup===false ? 1 : pace[at]; stage?.classList.toggle("mopup",this.hurry>=HURRY && this.speed>0);
      await this.waitUnpaused();
      const skip = this.speed === 0, actor = fr.actor && byId[fr.actor];
      const normal=this.chosen===1 && this.hurry<HURRY; // pauses shrink with a long battle, they do not vanish
      turn++;
      if(!skip && fr.kind==="start") {
        const foes=units.filter(u=>u.side), boss=foes.find(u=>u.boss);
        await sleep(260); this.say((boss??foes[0]).id,"start",turn); if(boss) sfx("alarm");
        await sleep((boss?1500:900)/this.speed);
      }
      if (!skip && actor && ["attack", "skill", "ult", "turn", "forte", "move", "skip", "wait"].includes(fr.kind)) {
        const pos = fr.units.find(u => u.id === fr.actor), p = project(pos.col, pos.row);
        banner.className = "banner on " + (actor.side ? "red" : "teal"); const mine=fr.kind==="forte" ? forteOf(actor.key) : null; if(mine) { banner.classList.add("gold"); const first=!called.has(actor.id); called.add(actor.id); if(first && this.hurry<HURRY) { callOut(stage,actor,vi,1150/this.speed); sfx("magic"); await sleep(520/this.speed); } }
        const action=mine?.name[vi?1:0] ?? fr.ult?.name ?? fr.turn?.name ?? (fr.kind==="attack"?fr.attack:null) ?? actor[fr.kind]?.name ?? word(({move:"Move",skip:"Stunned",wait:"Wait"})[fr.kind]);
        banner.textContent=actor.name+" · "+action;
        document.getElementById("u-" + actor.id)?.classList.add("acting");
        if(fr.kind!=="move") this.setCam(1.2, p.x, p.y - 50); await sleep(normal?PACE[fr.kind][0]/this.hurry:150/this.hurry); await this.waitUnpaused(); }
      if (fr.turn && !skip) sfx("alarm");
      if ((fr.ult ?? fr.turn) && this.speed) { await this.cutIn(fr.ult ?? fr.turn, this.settings.cutin); }
      if (fr.turn && this.speed) this.quake(document.getElementById("stage"));
      if(this.speed===0){this.apply(fr,units);ctx.onFrame?.(fr);continue;}
      const hit=blow=>{
        if(this.cancel) return; // the player has left: this stage is gone, or belongs to another fight
        this.apply(fr,units);
        ctx.onFrame?.(fr);
        if(!this.speed) return;
        const wards=fr.pops.some(p=>p.text==="Ward"||p.text==="Warded!"), good=fr.pops.some(p=>["Haste","Empower","Soothe"].includes(p.text));
        if(fr.kind==="ult") sfx("boom"); else if(blow) { if(!moveSound(blow,"hit") && fr.hurt.length) sfx("hit"); } else if(fr.hurt.length) sfx("hit");
        if(["dome","rise","orbit","glint"].includes(blow?.hit)) ; else if(wards) sfx("ward"); else if(good) sfx("magic"); else if(!blow && !fr.hurt.length && fr.pops.length) sfx("curse");
        if(fr.pops.some(p=>p.kind==="heal")) sfx("heal");
        const fallen=fr.units.filter(u=>!u.alive && !down.has(u.id));
        for(const u of fr.units) if(u.alive && down.delete(u.id)) sfx("heal");
        for(const u of fallen){ down.add(u.id); this.launch(u.id); sfx("ko"); }
        if(fallen.length && actor && !fallen.some(u=>u.id===actor.id)) this.say(actor.id,"start",turn,.75);
        else if(fr.hurt.length && !fallen.length) this.say(fr.hurt[0],"pain",turn,.16);
        for(const id of fr.hurt) {
          const el=field.querySelector("#u-"+id);
          this.pose(id,byId[id].key,"hurt",300/this.speed);
          if(!this.reduced) {
            const dir=byId[id].side?1:-1;
            el.querySelector(".fig:not(.ghost)").animate(reactionTo(blow?.hit,dir),{duration:(blow?460:350)/this.speed,easing:"ease-out"});
          }
        }
        this.relics(fr,field);
        if(!this.reduced) for(const {id,to} of fr.leaps??[]) { // jumping in front of a friend, and back again
          const el=field.querySelector("#u-"+id), p=project(...to), dx=p.x-parseFloat(el.style.left)+(byId[id].side?-30:30), dy=p.y-parseFloat(el.style.top)+6;
          el.style.zIndex=99; el.querySelector(".fig").animate([{translate:`${dx}px ${dy}px`},{translate:`${dx-10}px ${dy}px`,offset:.62},{translate:"0 0"}],{duration:760/this.speed,easing:"ease-out"});
        }
        const stacked={}; // several notes over one head sit above each other
        for(const pop of fr.pops){
          const nth=stacked[pop.id]=(stacked[pop.id]??-1)+1, big=fr.kind==="ult";
          const s=fr.units.find(x=>x.id===pop.id), pr=project(s.col,s.row);
          if(pop.kind==="forte" && !called.has(pop.id)) { called.add(pop.id); if(this.hurry<HURRY) callOut(stage,byId[pop.id],vi,1150/this.speed); }
          const label=document.createElement("div");
          label.className="pop "+pop.kind+(fr.kind==="ult"?" mighty":"");label.textContent=pop.kind==="forte"?forteOf(byId[pop.id].key).name[vi?1:0]:pop.kind==="calling" && byId[pop.id].branch && pop.text===byId[pop.id].branch.name[0]?byId[pop.id].branch.name[vi?1:0]:word(pop.text);
          label.style.left=pr.x+"px";label.style.top=pr.y-(["calling","forte"].includes(pop.kind)?178:104)*pr.s-(big?nth*(pop.kind==="dmg"?60:27):0)+"px";
          field.appendChild(label);setTimeout(()=>label.remove(),big?1500:1100);
        }
      };
      if(actor && fr.kind==="ult" && fr.fx.length) await this.unleash(fx,fr,actor,hit);
      else if(actor && fr.fx.length){
        const effect=fr.fx[0], was=this.shown?.units.find(u=>u.id===actor.id), now=fr.units.find(u=>u.id===actor.id);
        const move=moveOf(actor,fr.kind,!!was?.turned), aim=move && aimMove(fr.fx,move,actor.side), look=move && {...move,side:actor.side,foe:!!actor.side && fr.kind==="skill"};
        const tgt=aim?.tiles[0]?.to ?? effect.to[0], origin=project(...effect.from), dest=tgt?project(...tgt):origin, dir=Math.sign(dest.x-origin.x) || (actor.side?-1:1);
        // Whoever changes tiles as part of the blow goes to the new tile and stays there.
        const moved=was && now && (was.col!==now.col || was.row!==now.row), there=moved?project(now.col,now.row):null;
        const act=!move?"lunge":moved && !TRAVELS.includes(move.act)?"leap":!moved && TRAVELS.includes(move.act) && (aim.home || !aim.tiles.length)?"stomp":move.act;
        this.setCam(1.14,(origin.x+dest.x)/2,(origin.y+dest.y)/2-42);
        this.pose(actor.id,actor.key,"wind");
        const el=field.querySelector("#u-"+actor.id), figure=el.querySelector(".fig"), front=()=>{ el.style.zIndex=95; };
        const home=was?project(was.col,was.row):origin, frames=moved?arrive(act,{dx:there.x-home.x,dy:there.y-home.y,dir}):ACTS[act]({dx:dest.x-origin.x,dy:dest.y-origin.y,dir}), motions=[], ghosts=[];
        if(!this.reduced) {
          front(); motions.push(figure.animate(frames,{duration:1000,easing:"linear"}));
          if(TRAILS.includes(act) && normal) for(const n of [1,2,3]) { const ghost=figure.cloneNode(true); ghost.classList.add("ghost"); figure.after(ghost); ghosts.push(ghost); motions.push(ghost.animate(frames.map(f=>({...f,opacity:f.opacity*(.42-n*.1)})),{duration:1000,easing:"linear"})); }
          motions.forEach(m=>m.pause());
        }
        const motion=motions.length?{set currentTime(t) { motions.forEach((m,n)=>{ m.currentTime=Math.max(0,Math.min(999,t-n*34)); }); }}:null;
        const land=()=>{ if(moved && !this.reduced) { el.style.transition="none"; setTimeout(()=>{ el.style.transition=""; },60); } hit(aim?.look); if(!this.reduced) front(); if(move && HEAVY.includes(aim.look.hit) && fr.hurt.length && this.speed) this.jolt(fr.kind==="attack"?.45:.8); };
        try { await fx.play(fr,this,()=>{this.pose(actor.id,actor.key,"strike");if(!moveSound(aim?.look,"fly")) sfx("swing");},land,motion,look); }
        finally { motions.forEach(m=>m.cancel()); ghosts.forEach(g=>g.remove()); el.style.zIndex=layer(now.row); }
        this.pose(actor.id,actor.key,"idle");
      } else hit();
      if(this.speed && this.relicPause) await sleep(this.relicPause/this.speed);
      this.relicPause=0;
      if(this.speed && fr.kind!=="start") await sleep(normal?(PACE[fr.kind]?.[1]??630)/this.hurry:130/this.hurry);
      this.setCam(1,SW/2,SH/2);
      banner.className="banner";
      document.querySelectorAll(".u.acting").forEach(e=>e.classList.remove("acting"));

    }
    this.hurry=1; stage?.classList.remove("mopup"); banner.className="banner";
    field.querySelectorAll(".acting").forEach(e=>e.classList.remove("acting"));
    this.setCam(1, SW/2, SH/2);
    const last=frames.at(-1).units;
    if(this.speed && !this.cancel && !last.some(u=>byId[u.id].side && u.alive)) await this.cheer(last.map(u=>({...byId[u.id],...u})));
  }
}
