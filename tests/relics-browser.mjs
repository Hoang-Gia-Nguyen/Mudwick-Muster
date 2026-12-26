// Relics are rare, have pictures, and show themselves at work.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { road } from "./road.mjs";

const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  for(const calm of [false,true]) {
    const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:calm?"reduce":"no-preference"}), errors=[];
    p.on("pageerror",e=>errors.push(e.message)); p.on("response",r=>{if(r.status()>=400)errors.push(r.url())}); p.setDefaultTimeout(12000);
    const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}`).first().click();
    const J=()=>p.evaluate(()=>JSON.parse(localStorage.dm2).J);
    // Strong heroes and one stop straight ahead.
    const fight=async(kind,extra,relics)=>{
      await p.evaluate(relics=>{const s=JSON.parse(localStorage.dm2);s.J.relics=relics;for(const k of [s.J.main,...s.J.party]){s.J.xp[k]=900;s.J.hp[k]=1}localStorage.dm2=JSON.stringify(s)},relics);
      await p.evaluate(road,[kind,["toad","netter"],null,extra]); await p.reload(); await p.locator(".pathmap").waitFor(); await p.keyboard.press("ArrowDown");
      await click("fight");
    };
    await p.goto(process.env.GAME_URL||"http://localhost:5183/"); await p.locator("select").first().selectOption("vi");
    await click("newjourney"); await click("inspect");await click("main");await click("hire");await click("hire"); await click("sel",'[data-id=marsh]');await click("go");await click("enterdelve");

    // An ordinary fight pays in food or a lesson, never in relics. Maps from before still say "relic".
    await fight("fight",{spoils:"relic"},["umbrella","fang"]);
    await p.locator(".relic-burst.big").first().waitFor({state:"attached"}); await p.locator('.relicbar [data-relic="umbrella"].used').waitFor();
    assert.equal(await p.locator(".relicbar .relic-art img").count(),2);
    await click("stopb"); await click("afterbattle").catch(()=>{}); await p.locator('[data-act="prize"]').first().waitFor();
    assert.deepEqual(await p.locator('[data-act="prize"]').evaluateAll(l=>l.map(e=>e.dataset.k).sort()),["camp","drill","heal"]);
    const before=await J(); assert.equal(before.charge,25);
    await click("prize",'[data-k="drill"]'); const after=await J(); assert.equal(after.xp[after.main]-before.xp[before.main],before.reward.drill); assert.deepEqual(after.relics,["umbrella","fang"]);

    // A tough one offers three, each with its own picture.
    await fight("elite",{},["umbrella"]); await click("stopb"); await p.locator('[data-act="prize"]').first().waitFor();
    assert.equal(await p.locator(".relic-pick").count(),3);
    const art=await p.locator(".relic-pick img").evaluateAll(l=>l.map(i=>[i.src,i.naturalWidth>0])); assert(art.every(a=>a[1])); assert.equal(new Set(art.map(a=>a[0])).size,3);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); assert.equal((await J()).relics.length,2);
    assert.deepEqual(errors,[]); await p.close();
  }
  console.log("Relics: rare, pictured, seen at work, also with less motion OK");
} finally { await b.close(); }
