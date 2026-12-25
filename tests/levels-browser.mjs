// Levels go on past the Advance, foes can keep pace, and level 20 is the top.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { road } from "./road.mjs";

const b=await chromium.launch({executablePath:process.env.CHROMIUM}), shots=process.env.SHOTS;
try {
  for(const width of [390,1280]) {
    const p=await b.newPage({viewport:{width,height:844}}), errors=[];
    p.on("pageerror",e=>errors.push(e.message)); p.on("response",r=>{if(r.status()>=400)errors.push(r.url())}); p.setDefaultTimeout(12000);
    const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}`).first().click();
    const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
    const shot=async n=>{ if(!shots) return; await p.waitForTimeout(2200); if(n==="party") await p.getByText("Tới cấp 15: Lão luyện").first().scrollIntoViewIfNeeded(); await p.screenshot({path:`${shots}/lv-${width}-${n}.png`}); };
    const fits=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const give=xp=>p.evaluate(xp=>{const s=JSON.parse(localStorage.dm2);for(const k of [s.J.main,...s.J.party]){s.J.xp[k]=xp;s.J.hp[k]=1;s.advances[k]=0}localStorage.dm2=JSON.stringify(s)},xp);
    await p.goto(process.env.GAME_URL||"http://localhost:5183/"); await p.locator("select").first().selectOption("vi");
    await click("newjourney"); await click("inspect");await click("main");await click("hire");await click("hire");

    // Level 1 has nothing to choose. At level 14 foes keep pace unless told not to.
    await click("sel",'[data-id=marsh]'); await click("go"); await p.locator(".world").first().waitFor(); assert.equal(await p.locator(".pace").count(),0);
    await give(2909); await p.reload(); await p.getByText("Tới cấp 15: Lão luyện").first().waitFor(); await fits(); await shot("party");
    await click("sel",'[data-id=marsh]'); await click("go");
    const facts=()=>p.locator('[data-region="marsh"] .facts').innerText();
    assert.equal(await p.locator('.pace [data-v="1"]').getAttribute("aria-pressed"),"true"); assert.match(await facts(),/quái cấp 14–15/); await shot("map");
    await click("even",'[data-v="0"]'); assert.match(await facts(),/quái cấp 1–2/); assert.equal((await state()).even,false);
    await click("even",'[data-v="1"]'); await click("enterdelve",'[data-region="marsh"]'); await p.locator(".pathmap").waitFor();
    const up=(await state()).J.delve.up; assert(up>=12);

    // The gate drew new neighbours: tough foes carry a trait that shows before, during setup and in battle.
    await p.evaluate(road,["elite",["brute","netter","toad"],null,{trait:"thorny"}]); await p.reload(); await p.locator(".pathmap").waitFor(); await p.locator(".trait-mark").waitFor();
    await p.keyboard.press("ArrowDown"); await p.locator(".heads.trait").getByText("Gai góc").waitFor(); await fits(); await shot("trait-setup");
    await click("fight"); await p.locator(".pop.trait").first().waitFor({state:"attached"}); await shot("trait"); assert.equal(await p.locator(".trait-tag").count(),3);
    await click("stopb"); await p.locator("[data-act=prize]").first().waitFor(); await click("prize",`[data-k="heal"]`); await give(2909);
    // One win crosses level 15: the podium says what it brings, and the next fight starts with it.
    await p.evaluate(road,["fight",["toad","netter"],null,{}]); await p.reload(); await p.locator(".pathmap").waitFor(); await p.keyboard.press("ArrowDown");
    await click("fight"); const xpBefore=(await state()).J; await click("stopb"); await p.locator(".milestone").first().waitFor(); await fits(); await shot("podium");
    assert.match(await p.locator(".milestone").first().innerText(),/Lão luyện/);
    const won=(await state()).J; assert(won.xp[won.main]-xpBefore.xp[xpBefore.main]>=20+20+up*6);
    await click("prize",'[data-k="heal"]');

    // The top: no more to reach for, a golden outline, and an ultimate that leaves some behind.
    await give(6940); await p.evaluate(road,["fight",["troll","netter"],null,{}]); await p.reload(); await p.locator(".pathmap").waitFor(); await p.keyboard.press("ArrowDown");
    await click("fight"); await p.locator(".u.legendary").first().waitFor(); await p.waitForTimeout(700); await shot("legend");
    await click("stopb"); await p.locator('[data-act="prize"]').first().waitFor(); assert.match(await p.locator(".podium").innerText(),/20 \(tối đa\)/); await fits();
    assert.deepEqual(errors,[]); await p.close();
  }
  console.log("Levels to 20, even match, milestones OK");
} finally { await b.close(); }
