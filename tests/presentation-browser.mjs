import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const errors=[];
try {
  for(const width of [1280,375]) {
    const p=await browser.newPage({viewport:{width,height:840}});
    p.on("pageerror",e=>errors.push(e.message));
    p.on("response",r=>{if(r.status()>=400) errors.push(r.url())});
    p.setDefaultTimeout(10000);
    await p.goto(process.env.GAME_URL || "http://localhost:5183/");
    const click=(a,more="")=>p.locator(`[data-act="${a}"]${more}`).first().click();
    const capture=async name=>{
      await p.waitForTimeout(600);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+" overflow");
      if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/ui-${name}-${width}.png`});
    };
    await capture("menu");
    await click("settings");await capture("settings");await click("closedlg");
    await click("guide");await capture("guide");await click("closedlg");
    await click("book");await capture("roster");await click("closedlg");
    await click("newjourney");await capture("pick");
    // The town map is already on its way before the player gets there.
    assert(await p.evaluate(()=>performance.getEntriesByType("resource").some(r=>/\/town[^/]*\.webp/.test(r.name))),"town art preloaded");
    await click("inspect");await click("main");
    await capture("town");
    // Measured for all 56 leaders in both languages: 343 px for most, 361 px for the three with the longest next step.
    if(width===375) assert(await p.evaluate(()=>document.querySelector(".atlas").getBoundingClientRect().top+scrollY)<365,"goals push the map down");
    assert.equal(await p.locator(".now-tag").count(),1);
    const roof=await p.locator(".atlas").evaluate(map=>{
      const r=map.getBoundingClientRect();
      return document.elementFromPoint(r.left+r.width*.50,r.top+r.height*.10)?.closest("button")?.dataset.id;
    });
    assert.equal(roof,"guild");
    assert.equal(await p.locator(".landmark").count(),10);
    assert.equal(await p.locator(".landmark .pin small").count(),10);
    await p.locator(".landmark[data-id=marsh]").hover();
    await p.locator("#tip-marsh").waitFor({state:"visible"});
    assert.match(await p.locator("#tip-marsh").textContent(),/relics/);
    for(const id of ["inn","ferry","customs","marsh","tavern"]){
      await click("sel",`[data-id="${id}"]`);
      assert.equal(await p.locator(".landmark.chosen").getAttribute("data-id"),id);
    }
    await click("board");await capture("board");await click("closedlg");
    await click("hire");await click("hire");
    await click("sel",'[data-id=brawl]');await click("go");
    await capture("setup");
    // Phones get the upright field with larger fighters; every fighter, bar and name stays inside it.
    const field=await p.evaluate(()=>{
      const box=document.querySelector(".stagebox").getBoundingClientRect(), inside=r=>r.left>=box.left-1&&r.right<=box.right+1&&r.top>=box.top-1&&r.bottom<=box.bottom+1;
      return {ratio:box.height/box.width,tall:!!document.querySelector(".stagebox.tall"),
        figure:Math.min(...[...document.querySelectorAll(".u .fig")].map(e=>e.getBoundingClientRect().height)),
        inside:[...document.querySelectorAll(".u .fig>*,.u .nm,.u .bar")].every(e=>inside(e.getBoundingClientRect()))};
    });
    assert.equal(field.tall,width===375);
    assert(field.inside,"fighter outside the field");
    if(width===375) assert(field.ratio>1 && field.figure>=64,JSON.stringify(field));
    await click("peek",`[data-id^="p"]`); await click("tryult");
    await p.waitForFunction(()=>document.querySelector(".burst-art img")?.naturalWidth);
    await p.waitForTimeout(600);await capture("cut");
    await p.keyboard.press("Escape");
    await p.locator(".cutin.on").waitFor({state:"hidden"});
    await click("fight");
    const start=Date.now();
    await p.waitForFunction(()=>document.querySelector("#tick")?.textContent!=="tick 0" && document.querySelector("#tick")?.textContent);
    const elapsed=Date.now()-start;
    await p.locator("#status-list .condition").first().waitFor({timeout:35000});
    await click("pause");await capture("status");
    // A status word that appears under a resting mouse must not open its tooltip, because that pauses the battle.
    if(width===1280) {
      const hover=(x,y)=>p.evaluate(async([x,y])=>{
        document.querySelector("#status-list .kw").dispatchEvent(new MouseEvent("mouseover",{bubbles:true,clientX:x,clientY:y}));
        await new Promise(r=>setTimeout(r,400));
        return !!document.querySelector("#kwtip.on");
      },[x,y]);
      await p.evaluate(()=>document.dispatchEvent(new MouseEvent("mousemove",{clientX:5,clientY:5})));
      assert.equal(await hover(5,5),false);
      assert.equal(await hover(6,5),true);
      await p.evaluate(()=>document.querySelector("#status-list .kw").dispatchEvent(new MouseEvent("mouseout",{bubbles:true})));
    }
    assert(await p.locator(".sts .condition").count()>0);
    await click("spd",'[data-v="2"]');await click("pause");await click("stopb");
    await click("afterbattle");await capture("result");
    await click("sel",'[data-id=marsh]');await click("go");await capture("warning");
    await click("enterdelve");await capture("delve");
    console.log(width, "first action ms",elapsed);
    await p.close();
  }
  assert.deepEqual(errors,[]);
}finally{await browser.close()}

