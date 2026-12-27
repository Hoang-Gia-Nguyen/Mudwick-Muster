// The new frame from end to end: areas, a whole stage, every kind of stop, stars, losing, a new hero, relics, the daily and the harder steps.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong } from "./play.mjs"; import { ORDER } from "../proto/engine/areas.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
const inThumb=(p,sel)=>p.locator(sel).first().evaluate(e=>{const r=e.getBoundingClientRect(), top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return r.bottom<=innerHeight && r.top>innerHeight*.45 && r.height>=44 && !!top && (top===e||e.contains(top)||top.contains(e));});
try { for(const [width,height,lang] of [[375,667,"vi"],[360,740,"en"],[1280,800,"vi"]]) {
  const g=await open(b,{width,height,lang,quiet:true,change:s=>strong(s,490)}), {p,click,count,state,screen,look}=g;
  // The first area: one stage open, the rest shut, and "Enter" where a thumb is.
  await click("areas"); await p.locator(".stage-node").first().waitFor(); assert.equal(await count(".stage-node"),7); assert.equal(await count(".stage-node.shut"),6); assert.equal(await count(".area-chips button:disabled"),4); assert.equal(await count(".tiers"),0); await look("areas");
  if(width<700) for(const s of ['.go-row [data-act="enterstage"]','#dock button']) assert(await inThumb(p,s),`${s} within reach at ${width}`);
  await p.locator('.stage-node[data-k="mill"]').click(); assert(await p.locator('[data-act="enterstage"]').isDisabled()); await p.locator('.stage-node[data-k="reeds"]').click();
  // A whole stage: two fights, one boss, and HP that starts and ends with it.
  await click("enterstage"); let s=await state(), fights=0; assert.equal(await screen(),"setup"); assert.equal(s.J.delve.region,"reeds"); assert.deepEqual(s.J.hp,{});
  for(let n=0;n<14 && await screen()!=="end";n++) { const on=await screen(); await g.fits(on);
    if(on==="setup") { if(width<700) assert(await inThumb(p,'[data-act="fight"]')); fights++; await g.fight(); if(fights===1) { await look("reward"); if(width<700) assert(await inThumb(p,'.next-steps [data-act="prize"]'),"the choice is within reach"); await p.reload(); assert.equal(await screen(),"reward"); } } else if(on==="reward") await click("prize",'[data-k="heal"]'); else await p.waitForTimeout(300); }
  s=await state(); assert.equal(fights,3); assert(s.J.over.win); assert.equal(s.J.delve,null); assert.deepEqual(s.J.hp,{}); assert.deepEqual(s.stages.reeds,[s.J.over.stars]); await look("won");
  if(width<700) assert(await inThumb(p,'[data-act="nextstage"]')); await p.reload(); assert.equal(await screen(),"end");
  await click("nextstage"); await p.waitForFunction(()=>["setup","areas"].includes(document.body.dataset.screen)); if(await screen()==="areas") await click("enterstage"); assert.equal((await state()).J.delve.region,"lotus");
  // Leaving halfway keeps the XP and gives nothing else.
  await g.edit(s=>{ delete s.J.encounter; }); const xp=(await state()).J.xp; await click("quit"); await click("doquit"); s=await state(); assert.deepEqual(s.J.xp,xp); assert.equal(s.J.delve,null); assert.equal(s.stages.lotus,undefined); assert.equal(await screen(),"areas");

  // Every stop between the fights. A reload before a choice changes nothing.
  await g.stop("rest",null,{},s=>{for(const k of [s.J.main,...s.J.party]) s.J.hp[k]=.3;}); await look("rest"); let was=(await state()).J; await p.reload(); await click("visit"); await click("rest",'[data-k="sleep"]'); let j=(await state()).J; assert.equal(j.watch,was.watch+1); assert.equal(j.hp[j.main],.8); assert.equal(j.encounter.at,"end");
  const fallen=j.party[1]; await g.stop("rest",null,{},s=>{s.J.delve.fallen=[fallen];}); assert.equal(await count(".hearth .seat"),2); await click("restore"); j=(await state()).J; assert.deepEqual(j.delve.fallen,[]); assert.equal(j.hp[fallen],.5);
  await g.stop("rest"); const ideas=await p.locator(".fire-idea").evaluateAll(l=>l.map(e=>e.dataset.k)); assert(ideas.length>0 && ideas.length<4); for(const k of ideas) { await g.stop("rest"); await click("rest",`[data-k="${k}"]`); assert.equal((await state()).J.encounter.at,"end",k); }
  await g.stop("chest"); await p.locator('[data-act="prize"]').first().waitFor(); assert.equal(await count(".relic-pick"),2); await look("chest"); await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); s=await state(); assert.equal(s.relics.length,1); assert.deepEqual(s.J.relics,s.relics);
  await g.stop("vault",null,{},s=>s.J.items.push("permit")); await look("vault"); await click("vault"); assert.equal(await count(".relic-pick"),3); await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); assert.equal((await state()).relics.length,2);
  await g.stop("vault"); await click("skipstop"); assert.equal((await state()).J.encounter.at,"end");
  await g.stop("event"); await p.locator('[data-act="tale"]').first().waitFor(); await look("tale"); await click("tale"); await click("closedlg"); s=await state(); assert.equal(s.J.encounter.at,"end","straight on to the boss"); assert.equal(Object.keys(s.told).length,1);
  await g.stop("captive"); await look("captive"); await click("rescue",'[data-how="fight"]'); await g.fight(); s=await state(); assert(s.unlocked.includes("wick"));

  // Losing costs nothing and offers another go at once.
  await g.stop("end",["troll","brute","slinger"],{},s=>{ s.J.delve.level=20; s.J.delve.might=40; }); await g.fight(); await p.locator(".result.lost").waitFor(); await look("lost"); s=await state(); assert.equal(s.J.over.win,false); assert.equal(s.J.delve,null); assert.deepEqual(s.J.hp,{}); assert.equal(s.stages.marsh,undefined);
  if(width<700) assert(await inThumb(p,'[data-act="again"]')); await click("scout"); await p.locator(".scout").waitFor(); assert.equal(await screen(),"areas"); await p.locator('.scout [data-act="heroes"]').click(); assert.equal(await screen(),"heroes"); await look("heroes");

  // The last stage of an area: a relic, then one new hero out of three, once.
  await g.edit(s=>{ strong(s,2920); for(const id of ORDER.slice(0,6)) s.stages[id]=[3]; }); await g.stop("end",["troll","netter"]); await g.fight(); await p.locator(".relic-pick").first().waitFor(); await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); await p.locator(".result.won").waitFor();
  const had=(await state()).unlocked; await p.waitForTimeout(500); while(await count("dialog[open]")) await click("closedlg"); await look("join"); assert(await inThumb(p,".join"),"a new hero is the main button"); assert.equal(await count(".result-foot .primary"),1); await click("offer"); assert.equal(await count(".offer-row button"),3); await look("offer"); const names=await p.locator(".offer-row button").evaluateAll(l=>l.map(e=>e.dataset.k)); await p.reload(); await click("offer"); assert.deepEqual(await p.locator(".offer-row button").evaluateAll(l=>l.map(e=>e.dataset.k)),names);
  await click("offer",`[data-k="${names[2]}"]`); await click("takehero"); await look("joined"); await click("field",'[data-i="2"]'); s=await state(); assert.deepEqual(s.unlocked,[...had,names[2]]); assert.equal(s.J.party[1],names[2]); assert.equal(await count('[data-act="offer"]'),0); assert.equal(await count(".result-foot .primary"),1);

  // Relics: owned for good, three worn. Heroes trade places and nobody leads.
  await g.edit(s=>{ s.relics=["fang","pen","bell","pie"]; s.J.relics=["fang","pen","bell"]; s.J.over=null; }); await click("heroes"); await click("shelf"); await click("shelf",'[data-k="pie"]'); await p.locator('[data-act="wear"][data-k="pie"][data-i="0"]').click(); assert.deepEqual((await state()).J.relics,["pie","pen","bell"]); await look("shelf"); await click("closedlg");
  await p.locator('.hero-card:not(.in)').first().click(); await look("hero"); await click("field",'[data-i="0"]'); assert.equal(await count(".hero-card.in"),3);

  // The harder step opens with the area's last stage. The daily is one stage for a day and leaves the records alone.
  await click("areas"); await click("area",'[data-k="marsh"]'); assert.equal(await count(".tiers button:not(:disabled)"),2); await click("tier",'[data-i="1"]'); assert.equal(await count(".stage-node.shut"),6); await look("tier"); await click("enterstage"); assert.equal((await state()).J.delve.tier,1); await g.edit(s=>{ delete s.J.encounter; }); await click("quit"); await click("doquit");
  await click("daily"); s=await state(); assert(s.J.daily); const kept=JSON.stringify(s.stages); await g.stop("end",["toad"]); await g.fight(); await p.locator(".result.won").waitFor(); s=await state(); assert(s.daily.stars>0); assert.equal(JSON.stringify(s.stages),kept);

  // Two old guardians at the reunion, and every area draws its own picture.
  await g.edit(s=>{ for(const id of ORDER) s.stages[id]=[2]; s.J.over=null; }); await click("areas"); await click("tier",'[data-i="0"]'); for(const k of ["coast","crypt","library","clockwork","marsh"]) { await click("area",`[data-k="${k}"]`); { const hid=await p.evaluate(()=>{ const t=[...document.querySelectorAll(".tiers button")].map(e=>e.getBoundingClientRect()); return [...document.querySelectorAll(".stage-node")].filter(n=>{ const r=n.getBoundingClientRect(); return t.some(b=>r.left<b.right && r.right>b.left && r.top<b.bottom && r.bottom>b.top); }).map(n=>n.dataset.k); }); assert.deepEqual(hid,[],k+" stages under the difficulty buttons"); } assert.equal(await count(".stage-node.shut"),0); await look("area-"+k); }
  await click("area",'[data-k="clockwork"]'); await click("enterstage",'[data-k="reunion"]'); assert.equal((await state()).J.delve.map.nodes.at(-1).foes.length,2);
  await g.done(); console.log(width,lang,"areas, a whole stage, stops, loss, new hero, relics, harder step and daily OK");
} } finally { await b.close(); }
