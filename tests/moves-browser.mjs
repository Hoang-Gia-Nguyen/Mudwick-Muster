// In a real fight bodies travel to their target and back, trails tidy up after themselves, and less motion means none of it.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [width,quiet] of [[375,false],[1280,false],[375,true]]) {
  const {p,click,stop,done}=await open(b,{width,height:width>700?800:667,quiet});
  await stop("fight",["brute","slinger","tinSoldier"],{},s=>{ team(s,["wing","paws","forge"]); strong(s,700); s.settings.speed=1; });
  await p.evaluate(()=>{ window.far=0; window.ghosts=0; window.card=0; window.reel=0; const tick=()=>{ for(const f of document.querySelectorAll("#units .u.acting .fig:not(.ghost)")) far=Math.max(far,Math.abs(parseFloat(getComputedStyle(f).translate)||0)); for(const f of document.querySelectorAll("#units .u:not(.acting) .fig")) { const s=getComputedStyle(f); reel=Math.max(reel,Math.abs(parseFloat(s.translate)||0),Math.abs(parseFloat(s.rotate)||0),s.scale==="none"?0:Math.abs(1-parseFloat(s.scale))*100); } ghosts=Math.max(ghosts,document.querySelectorAll(".ghost").length); const q=document.querySelector(".pop.forte"); if(q && getComputedStyle(q).backgroundImage!=="none") card++; requestAnimationFrame(tick); }; tick(); });
  await click("fight"); await p.waitForTimeout(12000); const seen=await p.evaluate(()=>({far,ghosts,card,reel}));
  if(quiet) assert.deepEqual([seen.far,seen.ghosts,seen.reel],[0,0,0]); else { assert.ok(seen.far>60,`only ${seen.far}px`); assert.ok(seen.ghosts>0); assert.ok(seen.reel>8,`a struck figure should take the blow, ${seen.reel}`); } assert.equal(seen.card,0,"a call over a head is text, not a card");
  if(await p.evaluate(()=>document.body.dataset.screen)==="battle") await click("stopb"); await p.waitForFunction(()=>document.body.dataset.screen!=="battle"); assert.equal(await p.locator(".ghost").count(),0); await done();
} console.log("Bodies, trails and less motion OK"); } finally { await b.close(); }
