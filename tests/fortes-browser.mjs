// Every hero has a specialty: named on the cards, called out in battle, and shown while it builds up.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong, team, shots } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [width,height,lang,keys,foes] of [[375,667,"vi",["wing","roar","orrin"],["brute","troll","netter"]],[375,667,"en",["reginald","skillet","fen"],["brute","troll","slinger"]],[1280,800,"vi",["skillet","lily","cap"],["brute","troll","netter"]]]) {
  const {p,click,count,stop,look,done}=await open(b,{width,height,lang}); const tag=keys[0];
  await stop("fight",foes,{},s=>{ team(s,keys); strong(s,300); s.settings.speed=1; });
  assert.equal(await count(".fighter .niche"),3);
  // Everything that shows up during the fight, with the time it did.
  await p.evaluate(()=>{ window.seen=[]; const t0=performance.now(); new MutationObserver(l=>{ for(const m of l) for(const n of m.addedNodes) if(n.nodeType===1 && /\b(callout|forte|venom)\b/.test(n.className)) window.seen.push([n.className,n.textContent,Math.round(performance.now()-t0)]); }).observe(document.body,{childList:true,subtree:true}); });
  await click("fight"); await p.locator(".callout").first().waitFor({timeout:40000}); assert(await count(".pips i")>0 || !keys.some(k=>["roar","skillet"].includes(k))); if(shots) { await p.waitForTimeout(330); await p.screenshot({path:`${shots}/forte-call-${tag}.png`}); }
  for(let i=0;i<(shots?3:1);i++) { await p.waitForTimeout(3500); if(shots) await p.screenshot({path:`${shots}/forte-at${i}-${tag}.png`}); }
  await p.waitForFunction(()=>window.seen.some(x=>/pop/.test(x[0])),null,{timeout:40000}); if(process.env.SEEN) console.log(JSON.stringify(await p.evaluate(()=>window.seen)));
  if(await p.evaluate(()=>document.body.dataset.screen)==="battle") await click("stopb"); await p.waitForFunction(()=>document.body.dataset.screen!=="battle"); await look("forte-why-"+tag);
  await p.reload(); await done();
}
{ const {p,click,count,look,done}=await open(b,{width:375,height:667}); await click("heroes"); assert(await count(".hero-card .niche")>=50); assert.equal(await p.locator(".hero-card").evaluateAll(l=>l.filter(c=>{ const r=c.getBoundingClientRect(); return [...c.children].some(x=>x.getBoundingClientRect().bottom>r.bottom+1); }).length),0,"names and tags stay inside their cards"); if(shots) await p.locator(".hero-grid").first().evaluate(e=>e.scrollIntoView({block:"center"})); await look("forte-heroes"); await p.locator(".slot").first().click(); await p.locator(".forte").first().waitFor(); await look("forte-sheet"); await done(); }
console.log("Specialties: cards, call-outs and pips OK"); } finally { await b.close(); }
