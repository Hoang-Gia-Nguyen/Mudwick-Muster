// The rehearsal beside "Fight!": it reacts to every change and spends nothing.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  for(const [width,height] of [[390,844],[320,640],[1280,800]]) {
    const p=await (await b.newContext({viewport:{width,height},locale:"vi-VN"})).newPage(); p.setDefaultTimeout(9000);
    const errors=[]; p.on("pageerror",e=>errors.push(e.message));
    const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click(), S=()=>p.evaluate(()=>JSON.parse(localStorage.dm2)), box=p.locator(".rehearsal");
    await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
    await click("sel",'[data-id="brawl"]'); await click("go"); await box.waitFor(); assert.match(await box.innerText(),/Diễn tập 30 lần/); assert.doesNotMatch(await box.innerText(),/gục/,"practice is never fatal");
    await p.evaluate(()=>{ const s=JSON.parse(localStorage.dm2),e=s.J.encounter; Object.assign(e,{foes:["troll","netter","slinger"],lethal:true,kind:"delve",lvl:2}); localStorage.dm2=JSON.stringify(s); });
    await p.reload(); await box.waitFor(); const before=await S(), seen=new Set([await box.innerText()]);
    for(let i=0;i<6;i++) { await p.evaluate(i=>[...document.querySelectorAll('.stylebtns button:not(.on)')][i%3].click(),i); seen.add(await box.innerText()); }
    assert(seen.size>1,"a change of style shows"); const after=await S(); assert.equal(after.J.watch,before.J.watch); assert.deepEqual(after.J.hp,before.J.hp); assert.deepEqual(after.J.xp,before.J.xp);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)); const button=await p.locator('[data-act="fight"]').boundingBox(); assert(button.y+button.height<=height+1,"Fight stays in view");
    await click("fight"); await p.waitForFunction(()=>document.body.dataset.screen==="battle"); assert.deepEqual(errors,[]);
  }
  console.log("Rehearsal: reacts, costs nothing, fits OK");
} finally { await b.close(); }
