// The Villains' Reunion: closed until level 12, a guardian on every floor, two at the last table, and a place in the records.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const b=await chromium.launch({executablePath:process.env.CHROMIUM}), shots=process.env.SHOTS;
try {
  for(const width of [390,1280]) {
    const p=await b.newPage({viewport:{width,height:844},reducedMotion:"reduce"}), errors=[];
    p.on("pageerror",e=>errors.push(e.message)); p.on("response",r=>{if(r.status()>=400)errors.push(r.url())}); p.setDefaultTimeout(12000);
    const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}`).first().click(), J=()=>p.evaluate(()=>JSON.parse(localStorage.dm2).J);
    const shot=async n=>{ if(!shots) return; await p.waitForTimeout(900); await p.screenshot({path:`${shots}/re-${width}-${n}.png`}); };
    const fits=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    // Strong heroes, standing right before the last stop of the floor.
    const last=()=>p.evaluate(()=>{const s=JSON.parse(localStorage.dm2),d=s.J.delve;for(const k of [s.J.main,...s.J.party]){s.J.xp[k]=6940;s.J.hp[k]=1}s.J.relics=["fang","temper","candle","watch","bell"];
      d.at=d.map.nodes.find(n=>n.next.includes("end")).id;d.trail=["0-0",d.at];d.open=false;d.up=-14;localStorage.dm2=JSON.stringify(s)});
    await p.goto(process.env.GAME_URL||"http://localhost:5183/"); await p.locator("select").first().selectOption("vi");
    await click("newjourney"); await click("inspect");await click("main");await click("hire");await click("hire");
    await click("sel",'[data-id=marsh]'); await click("go"); await p.locator(".region.shut").getByText("Thư mời chỉ gửi").waitFor(); assert.equal(await p.locator('[data-region="reunion"]').count(),0);
    await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);for(const k of [s.J.main,...s.J.party])s.J.xp[k]=3000;localStorage.dm2=JSON.stringify(s)}); await p.reload();
    await click("sel",'[data-id=marsh]'); await click("go"); await p.locator('[data-region="reunion"]').scrollIntoViewIfNeeded(); await fits(); await shot("map");
    await click("enterdelve",'[data-region="reunion"]'); await p.locator(".pathmap").waitFor(); await fits(); await shot("floor");
    const met=[];
    for(let floor=1;floor<=3;floor++) {
      assert.equal((await J()).delve.floor,floor);
      await last(); await p.reload(); await p.locator(".pathmap").waitFor();
      await click("stop",'[data-id="end"]'); assert.match(await p.locator(".stop-info").innerText(),floor<3?/sang phòng tiếp theo/:/về đích/);
      await click("walk"); await p.locator('[data-act="fight"]').waitFor(); assert.equal(await p.locator(".bossplan").count(),floor<3?1:2); await fits(); if(floor===3) await shot("last");
      met.push(...(await J()).encounter.foes.slice(0,floor<3?1:2)); await click("fight"); await click("stopb");
      await p.locator('[data-act="prize"]').first().waitFor(); await click("prize",'[data-k="heal"]');
    }
    assert.equal(new Set(met).size,4);
    await p.getByText("TIỆC TÀN").waitFor(); await fits(); await shot("end");
    assert.equal((await p.evaluate(()=>JSON.parse(localStorage.dm2).history.at(-1))).route,"reunion");
    assert.deepEqual(errors,[]); await p.close();
  }
  console.log("Reunion: invitation, three tables, record OK");
} finally { await b.close(); }
