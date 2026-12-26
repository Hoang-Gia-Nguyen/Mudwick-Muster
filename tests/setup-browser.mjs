// Before a fight on a phone: foes named, the whole field in sight, Fight in reach, and on usual phones the style buttons too.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { road } from "./road.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,height,lang] of [[390,844,"vi"],[375,667,"vi"],[320,640,"vi"],[320,640,"en"]]) {
  const p=await (await b.newContext({viewport:{width,height},locale:lang==="vi"?"vi-VN":"en-US",reducedMotion:"reduce"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message)); const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click();
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
  await click("sel",'[data-id="marsh"]'); await click("go"); await click("enterdelve",'[data-region="marsh"]'); await p.locator(".pathmap").waitFor();
  for(const [name,args] of [["fight",["fight",["toad","netter","slinger"],null,{}]],["boss",["end",["troll","netter"],2,{}]],["warn",["fight",["troll","brute","toad"],null,{}]],["night",["fight",["toad","netter","slinger"],null,{}]]]) {
    if(name==="warn") await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2),j=s.J; [j.main,...j.party]=["reginald","griselda","nell"]; for(const k of [j.main,...j.party]){j.hp[k]=1;j.xp[k]=400;} localStorage.dm2=JSON.stringify(s);});
    if(name==="night") await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2); s.J.watch=1; localStorage.dm2=JSON.stringify(s);});
    await p.evaluate(road,args); await p.reload(); await p.locator(".pathmap").waitFor(); await p.keyboard.press("ArrowDown"); await p.locator('[data-act="fight"]').waitFor(); await p.waitForTimeout(1200);
    const r=await p.evaluate(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(); return {bar:q(".fightbar").top,button:q('[data-act="fight"]').bottom,field:q("#stagebox").bottom,styles:q(".quick-styles").bottom,hot:document.querySelector(".heads.hot")?.innerText??"",foes:document.querySelector(".foes").innerText,wide:document.documentElement.scrollWidth>innerWidth,high:innerHeight,scroll:scrollY};});
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/setup-${width}-${name}.png`});
    assert(!r.wide && r.scroll===0,`${width} ${name}`); assert(r.button<=r.high); assert(r.field<=r.bar,`${width} ${name} field ${JSON.stringify(r)}`); assert(r.styles<=r.bar,`${width} ${name} styles ${JSON.stringify(r)}`);
    if(name==="warn") { assert.match(r.hot,/3/,"the warning shows"); const styles=await p.locator(".quick-styles").boundingBox();
      // Picking a hero or a style explains itself without pushing the buttons away.
      for(const act of ["swapstyle","unit"]) { if(act==="unit") await p.locator("#u-p1").click(); else await click(act); await p.waitForTimeout(250); const now=await p.locator(".quick-styles").boundingBox(); if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/setup-${width}-${lang}-${act}.png`}); if(height<=700) { assert(Math.abs(now.y-styles.y)<2,`${width} ${act}`);
        const bar=await p.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect(), b=document.querySelector(".rehearsal"), rg=document.createRange(); rg.selectNodeContents(b); return {top:r(".fightbar").top,text:Math.max(...[...rg.getClientRects()].map(x=>x.right)),button:r('[data-act="fight"]').left};});
        assert(now.y+now.height<=bar.top,`${width} ${act} under the bar`); assert(bar.text<=bar.button,`${width} ${act} odds run into the button ${JSON.stringify(bar)}`); } assert(await p.locator(".howto-line.now").isVisible()); } }
    if(name==="night") assert(await p.locator(".muster>.heads").count(),"the night rule shows");
    if(lang==="vi" && !["warn","night"].includes(name)) assert.match(r.foes,name==="boss"?/Troll Thu Phí.*Ếch Quăng Lưới/s:/Cóc Pháp Sư.*Yêu Tinh Thực Tập/s); console.log(width,lang,name,Math.round(r.field),Math.round(r.styles),Math.round(r.bar));
    await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2); delete s.J.encounter; localStorage.dm2=JSON.stringify(s);});
  } assert.deepEqual(errors,[]); await p.close(); } console.log("Setup on a phone: foes, field and Fight in sight OK"); } finally { await b.close(); }
