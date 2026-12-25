// A side storyline from its last errand to the ending, the beast book, and the help it leaves behind.
import {chromium} from "playwright";
import assert from "node:assert/strict";

const widths=process.env.WIDTH?[Number(process.env.WIDTH)]:[375,800,1280];
const url=process.env.GAME_URL||"http://localhost:5180/", shots=process.env.SHOTS;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for(const width of widths) {
    const ctx=await browser.newContext({viewport:{width,height:844},reducedMotion:"reduce"}), p=await ctx.newPage(), errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
    p.setDefaultTimeout(8000);
    const click=(act,extra="")=>p.locator(`[data-act="${act}"]${extra}`).first().click();
    const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
    const shot=async name=>{ if(shots) await p.screenshot({path:`${shots}/errand-${width}-${name}.png`}); };
    const fits=async where=>assert(await p.evaluate(()=>{const d=document.querySelector("dialog");return document.documentElement.scrollWidth<=innerWidth && (!d.open || d.scrollWidth<=d.clientWidth)}),`${where} overflows at ${width}`);
    await p.goto(url); await p.selectOption("#lang","vi");
    // An empty book explains where to look.
    await click("book"); await click("beasts");
    assert.equal(await p.locator(".beasts .unmet").count(),20); assert.equal(await p.locator(".beasts button").count(),0);
    await fits("empty book"); await click("closedlg");
    for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
    // Five of Fen's six places were cleared before.
    await p.evaluate(()=>{
      const s=JSON.parse(localStorage.dm2);
      for(const route of ["lotus","mill","duckkeep","caps","thorns"]) s.history.push({win:true,route,main:s.J.main,score:1,n:++s.journeys,how:""});
      for(const k of [s.J.main,...s.J.party]) s.J.xp[k]=940;
      localStorage.dm2=JSON.stringify(s);
    });
    await p.reload(); await click("sel",'[data-id="marsh"]'); await click("go");
    await p.locator(".side-trips>summary").click();
    assert.equal(await p.locator(".side-trips .region").count(),30);
    assert.match(await p.locator(".errand[open]>summary").innerText(),/Fen Reed · 5\/6/);
    await fits("map"); await p.locator(".errand[open]").scrollIntoViewIfNeeded(); await shot("map");
    await click("enterdelve",'[data-region="reeds"]'); await p.locator("body.side-trip").waitFor();
    assert.equal((await state()).J.delve.sight,0);
    await p.evaluate(()=>{
      const s=JSON.parse(localStorage.dm2),d=s.J.delve,boss=d.F.monsters.find(m=>m.id==="boss");
      d.F.monsters=[boss];d.F.exit=[3,3];boss.x=3;boss.y=3;d.pos=[2,3];
      d.F.grid[3][2]=d.F.grid[3][3]=".";d.F.gate=null;d.F.chests=[];d.F.heal=null;
      localStorage.dm2=JSON.stringify(s);
    });
    await p.reload(); await p.keyboard.press("ArrowRight"); await click("fight"); await click("stopb");
    // The guardian and its two guards are met for the first time.
    await p.locator(".new-pages").waitFor();
    const pages=await p.locator(".new-pages p").count(); assert(pages>=1);
    await fits("reward"); await p.locator(".new-pages").scrollIntoViewIfNeeded(); await shot("pages");
    await p.reload(); await p.locator(".new-pages").waitFor(); assert.equal(await p.locator(".new-pages p").count(),pages);
    await click("prize",'[data-k="heal"]'); await p.keyboard.press("ArrowRight");
    await p.locator("body[data-screen=end]").waitFor();
    assert.match(await p.locator(".finale").allInnerTexts().then(x=>x.join()),/6\/6/);
    await fits("end"); await shot("end");
    await click("errandend");
    for(let i=0;i<3;i++) { if(!i) { await fits("ending"); await shot("ending"); } await click("nextline"); }
    assert.match(await p.locator(".novel .goal").innerText(),/nhìn xa thêm 1 ô/);
    await fits("last line"); await click("closedlg");
    // The help lasts into the next expedition of an ordinary journey.
    await click("onward"); await click("sel",'[data-id="marsh"]'); await click("go");
    await p.locator(".side-trips>summary").click();
    assert.match(await p.locator(".errand[open]>summary").innerText(),/Brine · 0\/6/);
    await click("enterdelve",'[data-region="marsh"]'); await p.locator("body[data-screen=delve]").waitFor();
    assert.equal((await state()).J.delve.sight,1);
    await click("home"); await click("book"); await click("beasts");
    const known=Object.keys((await state()).beasts).length; assert(known>=12);
    assert.equal(await p.locator(".beasts button").count(),known);
    const name=await p.locator(".beasts button").nth(3).getAttribute("aria-label");
    await p.locator(".beasts button").nth(3).click();
    assert.equal(await p.locator(".beast-page h3").innerText(),name);
    await fits("book"); await shot("book");
    await p.locator(".shelves button").nth(3).click(); assert.equal(await p.locator(".beasts .unmet").count(),20);
    await click("closedlg"); await p.selectOption("#lang","en"); await click("book"); await click("beasts");
    assert.match(await p.locator(".beastbook").innerText(),/Beast book/);
    assert.deepEqual(errors,[]); await ctx.close();
    console.log(`Side storyline, ending, lasting help and beast book OK at ${width}`);
  }
}finally{await browser.close()}
