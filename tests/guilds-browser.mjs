import assert from "node:assert/strict";
import {chromium} from "playwright";
import {STORIES} from "../proto/data.js";
import {line} from "../proto/engine/petition.js";

const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  const page=await browser.newPage({viewport:{width:1280,height:850}});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400) errors.push(r.url())});
  page.setDefaultTimeout(7500);
  await page.goto(process.env.GAME_URL||"http://localhost:5183");
  const action=(a,suffix="")=>page.locator(`[data-act="${a}"]${suffix}`).first();
  const click=(a,suffix)=>action(a,suffix).click();
  const go=async()=>{const b=page.locator("dialog [data-act=petition]");if(await b.count()) await b.click()};
  const state=()=>page.evaluate(()=>JSON.parse(localStorage.dm2));
  const shot=async name=>{
    await page.evaluate(()=>document.fonts.ready);
    if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+"/"+name+".png"});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
      (!document.querySelector("dialog").open || document.querySelector("dialog").scrollWidth<=document.querySelector("dialog").clientWidth)));
  };
  await click("continue"); await click("town"); await click("board");
  const p_field=()=>page.locator(`dialog[open] [data-act="field"]`).first().click();
  const groups=await page.locator(".guilds [data-group]").count();
  let total=0;
  for(let g=0;g<groups;g++){
    await click("board",`[data-group="${g}"]`);
    await page.waitForFunction(()=>[...document.querySelectorAll(".postings img")].every(i=>i.naturalWidth));
    await shot("guild"+g);
    const ids=await page.locator(".postings button").evaluateAll(nodes=>nodes.map(e=>e.dataset.k));
    for(const id of ids){
      await click("story",`[data-k="${id}"]`);
      await click("accept-petition");
      if(!total) await shot("first");
      await go();await click("decide");
      if(!total){
        await page.reload(); await click("town");
        await page.setViewportSize({width:375,height:800});
        await click("board");await shot("phone");
        await click("story",`[data-k="${id}"]`);await shot("second");
      }
      assert.equal(await page.locator("dialog [data-act=decide]").count(),0);
      if(!total) { assert(await page.locator(".deed-go .primary").count()); }
      // The deed itself is covered by the unit and quest-line browser checks.
      await page.evaluate(k=>{const s=JSON.parse(localStorage.dm2);s.petitions[k].deed=true;localStorage.dm2=JSON.stringify(s)},id);
      await page.reload(); await click("town");
      await click("board");await click("board",`[data-group="${g}"]`);await click("story",`[data-k="${id}"]`);await go();
      assert.equal(await page.locator("#dlg h2").innerText(),STORIES[id].events[1].title);
      await click("decide",'[data-i="1"]');
      assert((await state()).unlocked.includes(id));
      total++;
      assert(await page.locator(".welcome-art img").evaluate(i=>i.decode().then(()=>i.naturalWidth>0)),id);
      if(total===1){
        await shot("complete");await p_field();
        { const j=(await state()).J; assert([j.main,...j.party].includes(id)); }
        await click("town"); await click("sel",'[data-id="brawl"]');await click("go");
        await page.setViewportSize({width:1280,height:850});
        await page.waitForFunction(()=>document.querySelector("#stage img.recruit")?.naturalWidth);
        await shot("combat");await click("fight");await click("stopb");await click("afterbattle");
        await click("board");
      }else await page.locator("dialog [data-act=board]").click();
    }
  }
  await page.reload(); await click("town");
  assert.equal(Object.keys((await state()).endings).length,total);
  assert.equal(total,Object.keys(STORIES).length);
  assert.deepEqual(errors,[]);
  console.log("Guilds",groups,"heroes",total,"events",total*2);
}finally{await browser.close()}

