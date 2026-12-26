// Relics are rare, have pictures, and show themselves at work.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";

const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  for(const calm of [false,true]) {
    const {p,click,count,state,stop,done}=await open(b,{quiet:calm}), J=async()=>(await state()).J;
    const fight=async(kind,relics)=>{ await stop(kind,["toad","netter"],{},s=>{ s.relics=relics; s.J.relics=relics; strong(s,900); }); await click("fight"); };

    // An ordinary fight pays in food or a lesson, never in relics.
    await fight("fight",["umbrella","fang"]);
    await p.locator(".relic-burst.big").first().waitFor({state:"attached"}); await p.locator('.relicbar [data-relic="umbrella"].used').waitFor();
    assert.equal(await p.locator(".relicbar .relic-art img").count(),2);
    await click("stopb"); await p.locator('[data-act="prize"]').first().waitFor();
    assert.deepEqual(await p.locator('[data-act="prize"]').evaluateAll(l=>l.map(e=>e.dataset.k).sort()),["camp","drill","heal"]);
    const before=await J();
    await click("prize",'[data-k="drill"]'); const after=await J(); assert.equal(after.xp[after.main]-before.xp[before.main],before.reward.drill); assert.deepEqual(after.relics,["umbrella","fang"]);

    // The boss at the end of an area guards three, each with its own picture.
    await fight("end",["umbrella"]); await click("stopb"); await p.locator('[data-act="prize"]').first().waitFor();
    assert.equal(await count(".relic-pick"),3);
    const art=await p.locator(".relic-pick img").evaluateAll(l=>l.map(i=>[i.src,i.naturalWidth>0])); assert(art.every(a=>a[1])); assert.equal(new Set(art.map(a=>a[0])).size,3);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); assert.equal((await J()).relics.length,2);
    await done();
  }
  console.log("Relics: rare, pictured, seen at work, also with less motion OK");
} finally { await b.close(); }
