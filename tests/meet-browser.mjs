// The hero page says who can join next and where; the same three are really offered. The rest wait folded away by guild.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong } from "./play.mjs"; import { AREAS, ORDER } from "../proto/engine/areas.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), final=AREAS[0].final;
try { for(const [width,height,lang] of [[375,667,"vi"],[320,640,"en"],[1280,800,"vi"]]) {
  const {p,click,state,look,count,stop,fight,edit,done}=await open(b,{width,height,lang,change:s=>{ strong(s,2920); ORDER.slice(0,4).forEach(id=>s.stages[id]=[2]); }});
  await click("heroes"); const three=await p.locator(".meet-next .hero-card").evaluateAll(l=>l.map(e=>e.dataset.k)); assert.equal(three.length,3); assert.deepEqual((await state()).eyeing.keys,three);
  assert.match(await p.locator(".meet-next p").innerText(),/1-7[\s\S]*3 (màn|stages)/); assert(await p.evaluate(()=>document.documentElement.scrollHeight)<height*3.4,"the page stays short");
  assert.equal(await p.locator(".hero-grid.away:visible").count(),0); await p.locator(".meet-next").evaluate(e=>e.scrollIntoView({block:"center"})); await look("meet-next");
  await p.locator('[data-act="metguild"]').first().click(); assert(await p.locator(".hero-grid.away:visible .hero-card").count()>=8); await p.locator('[data-act="metguild"]').first().evaluate(e=>e.scrollIntoView({block:"start"})); await look("meet-guild");
  // A look at someone and back keeps the guild open; a trade shows only that trade.
  await p.locator(".hero-grid.away:visible .hero-card").first().click(); await p.locator('#dlg [data-act="story"]').waitFor(); await click("closedlg"); assert.equal(await p.locator(".hero-grid.away:visible").count(),1);
  await p.locator(`.meet-next [data-k="${three[0]}"]`).click(); assert.match(await p.locator("#dlg .sheet-foot").innerText(),/1-7/); await look("meet-sheet"); await click("closedlg");
  await p.locator('.class-filter button').nth(1).click(); assert.equal(await count(".meet-next"),0); assert(await p.locator(".hero-grid.away:visible .hero-card").count()>0); await p.locator('.class-filter button').first().click();
  await p.locator('.meet-next [data-act="areas"]').click(); await click("pickstage",`[data-k="${final}"]`); assert.deepEqual(await p.locator(".faces button").evaluateAll(l=>l.map(e=>e.dataset.k)),three); await p.locator(".faces").evaluate(e=>e.scrollIntoView({block:"center"})); await look("meet-faces");
  // Winning there offers exactly those three.
  await edit(s=>{ ORDER.slice(0,6).forEach(id=>s.stages[id]=[2]); }); await stop("end",["troll","netter"],{},s=>{ s.J.delve.region=final; }); await fight(); await p.locator(".relic-pick").first().waitFor(); await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); await p.locator(".result.won").waitFor();
  const s=await state(); assert.deepEqual(s.offers[0].keys,three); await edit(s=>{ s.J.over=null; }); if(!await count("#dock [data-act=heroes]:visible")) await click("areas"); await click("heroes"); const then=(await state()).eyeing; assert.equal(then.area,AREAS[1].id); assert(then.keys.every(k=>!three.includes(k))); await done(); }
  console.log("Heroes to meet: who, where, and the same three in the end OK"); } finally { await b.close(); }
