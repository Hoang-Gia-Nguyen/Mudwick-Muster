// In a fight that looks bad, one tap makes the one change that helps most. It can be undone, costs nothing and never shows for safe fights.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), wins=async p=>parseFloat(await p.locator(".rehearsal i").evaluate(e=>e.style.getPropertyValue("--win")));
try { let helped=0, none=0; for(const [width,height,lang] of [[375,667,"vi"],[320,640,"en"],[390,844,"vi"],[1280,800,"en"]]) {
  const {p,stop,click,state,look,done}=await open(b,{width,height,lang}), coach=p.locator(".coach");
  await stop("end",["troll"],{},s=>{ team(s,["griselda","hilda","reginald"]); strong(s,2920); Object.assign(s.J.delve,{level:1}); }); assert.equal(await coach.count(),0,"a safe fight needs no help");
  for(const level of [2,3,4,5,6,8,20]) { await stop("end",["troll","netter","slinger"],{},s=>{ team(s,["griselda","hilda","reginald"]); strong(s,0); Object.assign(s.J.delve,{level}); }); if(!await coach.count()) continue;
    const before=await state(), odds=await wins(p); if(level===4) await look("coach-before"); const box=await p.locator(".rehearsal").boundingBox(); assert(box.height>=40 && box.width>=90,"big enough for a thumb");
    const t=Date.now(); await p.mouse.click(box.x+box.width/2,box.y+12); const line=p.locator(".howto-line.now"); await line.waitFor(); const text=await line.innerText(), took=Date.now()-t; assert(took<2500,`${took} ms`); assert.doesNotMatch(text,/undefined|null|NaN/); assert.equal(await line.evaluate(e=>getComputedStyle(e).display==="none"),false);
    const after=await state(); assert.deepEqual(after.J.hp,before.J.hp); assert.equal(after.J.watch,before.J.watch); assert.deepEqual(after.J.xp,before.J.xp);
    if(await p.locator('[data-act="uncoach"]').count()) { if(!helped) console.log(took+" ms",text); helped++; assert(await wins(p)>=odds+19,"the change is worth it"); await look(`coach-${level}`); await click("uncoach"); assert.equal(await wins(p),odds,"undone"); const styles=(await state()).J.styles; for(const k of ["griselda","hilda","reginald"]) assert.equal(styles[k]??0,before.J.styles[k]??0); }
    else { if(!none) console.log(text); none++; assert.equal(await coach.count(),0,"nothing more to offer"); }
    const f=await p.locator('[data-act="fight"]').boundingBox(); assert(f.y+f.height<=height+1); }
  await done(); } assert(helped && none,`${helped} ${none}`); console.log("One tap of help before a hard fight OK"); } finally { await b.close(); }
