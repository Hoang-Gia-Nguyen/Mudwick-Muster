// The town ledger: from the first day, after the main story, and every row's button.
import {chromium} from "playwright";
import assert from "node:assert/strict";

const url=process.env.GAME_URL||"http://localhost:5180/", shots=process.env.SHOTS;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for(const width of process.env.WIDTH?[Number(process.env.WIDTH)]:[375,1280]) {
    const ctx=await browser.newContext({viewport:{width,height:844},reducedMotion:"reduce"}), p=await ctx.newPage(), errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
    p.setDefaultTimeout(8000);
    const click=(act,extra="")=>p.locator(`[data-act="${act}"]${extra}`).first().click();
    const fits=async name=>{
      assert(await p.evaluate(()=>{const d=document.querySelector("dialog");return document.documentElement.scrollWidth<=innerWidth && (!d.open || d.scrollWidth<=d.clientWidth)}),name+" overflows");
      if(shots) await p.screenshot({path:`${shots}/ledger-${width}-${name}.png`});
    };
    await p.goto(url); await p.selectOption("#lang","vi");
    for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
    assert.match(await p.locator(".ledger-link").innerText(),/Sổ việc 0%/);
    await click("ledger"); assert.equal(await p.locator(".strand").count(),8);
    assert.match(await p.locator(".strand.pick").innerText(),/Cốt truyện chính 0\/3/); await fits("new"); await click("closedlg");
    // The main story is over and four cup matches are won.
    await p.evaluate(()=>{
      const s=JSON.parse(localStorage.dm2); s.saga={...s.saga,at:3,step:0,picks:[0,1,0]}; s.cup=4; s.readEndings={[s.J.main]:1};
      s.J.xp[s.J.main]=400; s.beasts={reedSnail:1}; localStorage.dm2=JSON.stringify(s);
    });
    await p.reload(); assert.match(await p.locator(".saga").innerText(),/Cúp Hào Nước\. Trận tới: Bữa Sáng Nặng Bụng/); await fits("town");
    await click("saga"); assert.match(await p.locator(".strand.pick").innerText(),/Cúp Hào Nước 4\/10/); await fits("after");
    assert.doesNotMatch(await p.locator(".ledger").innerText(),/undefined|null/);
    await p.locator(".strand.pick").click(); assert.equal(await p.locator(".landmark.chosen").getAttribute("data-id"),"brawl"); assert.equal(await p.locator("dialog[open]").count(),0);
    // Each of the other rows opens something, and nothing breaks.
    for(const [i,want] of [[1,".world"],[3,".boardhead"],[5,".world"],[7,".beastbook"]]) {
      await click("ledger"); await p.locator(".strand").nth(i).click(); await p.locator(`dialog[open] ${want}`).first().waitFor(); await p.reload();
    }
    await click("ledger"); await p.locator(".strand").nth(6).click(); assert.equal(await p.locator(".landmark.chosen").getAttribute("data-id"),"tavern");
    // Everything finished in English.
    await p.selectOption("#lang","en"); await click("ledger"); assert.match(await p.locator(".ledger").innerText(),/The town ledger/); await click("closedlg");
    assert.deepEqual(errors,[]); await ctx.close();
    console.log(`Ledger, suggestions and links OK at ${width}`);
  }
}finally{await browser.close()}
