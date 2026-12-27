// One hero's sheet: leaf through everyone without closing it, and choose how they fight; the next battle starts that way.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong, team } from "./play.mjs"; import { CHARACTERS } from "../proto/data.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [width,height,lang] of [[375,667,"vi"],[320,640,"en"],[1280,800,"vi"]]) {
  const {p,click,count,state,look,stop,done}=await open(b,{width,height,lang,change:s=>{ team(s,["hilda","chester","bardolph"]); strong(s,1400); s.unlocked.push("nell","finn"); }});
  await click("heroes"); const list=await p.locator(".class-filter + .hero-grid .hero-card").evaluateAll(l=>l.map(e=>e.dataset.k)); await p.locator(".slot").first().click();
  const name=()=>p.locator("#dlg .profile h2").innerText(), seen=[]; for(const k of list) { seen.push(await name()); await p.locator(".pager button").last().click(); } assert.equal(new Set(seen).size,list.length); assert.equal(await name(),seen[0],"round again");
  await p.locator(".pager button").first().click(); assert.equal(await name(),seen.at(-1)); await p.locator(".pager button").last().click();
  const before=await state(), k="hilda", way=i=>p.locator(`[data-act="way"][data-i="${i}"]`); assert.equal(await way(0).getAttribute("aria-pressed"),"true"); await look("hero-top");
  await way(1).click({position:{x:20,y:14}}); assert.equal(await way(1).getAttribute("aria-pressed"),"true"); const after=await state(); assert.equal(after.J.styles[k],1); assert.deepEqual({...after.J,styles:0},{...before.J,styles:0}); await look("hero-way");
  await p.reload(); await stop("fight",["troll","toad"]); assert.equal((await state()).J.encounter.party.find(x=>x.key===k).styleIndex,1,"the fight starts that way");
  await done(); }
  // Somebody not met yet has nothing to choose.
  const {p,click,count,done}=await open(b,{width:375,height:667}); await click("heroes"); await click("metguild"); await p.locator('.hero-grid.away:visible .hero-card').first().click(); assert.equal(await count('#dlg [data-act="way"]')+await count("#dlg .pager"),0); assert.equal(await count("#dlg .moves p"),4); await done();
  console.log("Hero sheet: leaf through, choose a style, kept into battle OK"); } finally { await b.close(); }
