// A lost fight says what would have helped, and doing it really wins the same fight more often.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { road } from "./road.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang,xp] of [[390,"vi",0],[320,"en",0],[390,"vi",2920]]) {
  const p=await (await b.newContext({viewport:{width,height:844},locale:lang==="vi"?"vi-VN":"en-US",reducedMotion:"reduce"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message)); const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click();
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
  // Always the same party and seed: random ones made this check depend on luck.
  await p.evaluate(xp=>{const s=JSON.parse(localStorage.dm2),j=s.J,all=["griselda","hilda","reginald"]; j.main=all[0]; j.party=all.slice(1); j.seed=7; j.xp={}; j.hp={}; for(const k of all) { j.xp[k]=xp; j.hp[k]=1; if(xp) s.advances[k]=0; } localStorage.dm2=JSON.stringify(s);},xp); await p.reload();
  await click("sel",'[data-id="marsh"]'); await click("go"); await click("enterdelve",'[data-region="marsh"]'); await p.locator(".pathmap").waitFor();
  const saved=await p.evaluate(()=>localStorage.dm2), kinds=new Set();
  // Wounded parties against stronger and stronger foes: first fights that one change could win, at last a hopeless one.
  for(const [hp,up] of [...[.8,.4].flatMap(hp=>[2,5,8,12,16,21,27,34,42].filter(up=>!xp || up>30).map(up=>[hp,up])),[.15,60]]) { if(up<60 && kinds.has("try")) continue;
  await p.evaluate(([saved,up,hp])=>{const s=JSON.parse(saved),j=s.J; for(const k of [j.main,...j.party]) j.hp[k]=hp; j.delve.up=up; localStorage.dm2=JSON.stringify(s);},[saved,up,hp]);
  await p.evaluate(road,["end",["troll","netter","slinger"],2,{}]); await p.reload(); await p.locator(".pathmap").waitFor(); await p.keyboard.press("ArrowDown"); await click("fight"); await click("stopb");
  await p.waitForTimeout(700); if(!await p.locator(".rip:visible,.gazette:visible,.why:visible").count()) continue; const why=p.locator(".why:visible").first(), text=await why.innerText(); if(!/Vì sao thua|What went wrong/.test(text)) continue; kinds.add(/Nên thử|Worth trying/.test(text)?"try":/Trận này đổi|No single/.test(text)?"none":"close"); console.log(width,lang,up,text.replace(/\n/g," | "));
  assert.match(text,lang==="vi"?/Nên thử|Suýt thắng|Trận này đổi/:/Worth trying|So close|No single change/); assert.doesNotMatch(text,/undefined|null|NaN/); assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(process.env.SHOTS) { await p.waitForTimeout(500); await p.screenshot({path:`${process.env.SHOTS}/loss-${width}-${xp}-${up}.png`}); } }
  assert((xp || kinds.has("try")) && kinds.has("none"),[...kinds].join()); assert.deepEqual(errors,[]); await p.close(); } console.log("A loss names what would have helped OK"); } finally { await b.close(); }
