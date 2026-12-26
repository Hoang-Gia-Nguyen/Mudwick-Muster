// The guild board: most of a guild in sight on a phone, three people who would help at the next stage, and Accept in reach.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong, team } from "./play.mjs"; import { ORDER } from "../proto/engine/areas.js"; import { STORIES } from "../proto/data.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [width,height,lang,xp,won] of [[375,667,"vi",300,11],[320,640,"en",2920,3],[390,844,"vi",0,0],[1280,800,"vi",300,11]]) {
  const {p,click,count,state,look,done}=await open(b,{width,height,lang,change:s=>{ if(xp) strong(s,xp); ORDER.slice(0,won).forEach(id=>s.stages[id]=[2]); }});
  await click("town"); const before=await state(), t=Date.now(); await click("board"); await p.locator("#fit .scout-wait").waitFor({state:"detached",timeout:60000}); console.log(width,Date.now()-t,"ms",(await p.locator("#fit p").first().innerText()));
  assert.deepEqual((await state()).J,before.J,"looking spends nothing"); const text=await p.locator("#fit").innerText(); assert.doesNotMatch(text,/undefined|NaN|null/); await look("board");
  const seen=await p.locator(".postings button").evaluateAll((l,h)=>l.filter(e=>e.getBoundingClientRect().bottom<=h).length,height); if(height>800 && width<700) assert(seen>=6,`${seen} people in sight`);
  const picks=await p.locator(".fit-row button").evaluateAll(l=>l.map(e=>e.dataset.k)); assert(picks.length<=3 && picks.every(k=>STORIES[k] && !before.unlocked.includes(k))); if(won===11) assert(picks.length,"somebody helps");
  await click("board",'[data-group="3"]'); assert.equal(await count("#fit .scout-wait"),0,"found once, kept"); assert.equal(await count(".postings button"),10);
  await p.locator(picks.length?".fit-row button":".postings button").first().click(); await look("board-hero");
  await p.evaluate(()=>Promise.all(document.querySelector("dialog").getAnimations().map(a=>a.finished.catch(()=>0)))); const go=await p.locator('[data-act="accept-petition"]').evaluate(e=>{const r=e.getBoundingClientRect(); return [r.top,r.bottom,innerHeight];}); assert(go[1]<=go[2],`accept in sight ${go}`);
  await click("accept-petition"); assert((await state()).petition); await p.locator('.sheet-foot [data-act="petition"]').waitFor(); await done(); }
  console.log("Guild board: faces, who would help, accept in reach OK"); } finally { await b.close(); }
