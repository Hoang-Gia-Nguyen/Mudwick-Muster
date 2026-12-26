// Before a fight on a phone: foes named, the whole field in sight, Fight in reach, and on usual phones the style buttons too.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,height,lang] of [[390,844,"vi"],[375,667,"vi"],[320,640,"vi"],[320,640,"en"]]) {
  const {p,click,stop,done}=await open(b,{width,height,lang,quiet:true});
  for(const [name,args] of [["fight",["fight",["toad","netter","slinger"]]],["boss",["end",["troll","netter"]]],["warn",["fight",["troll","brute","toad"]]],["night",["fight",["toad","netter","slinger"]]]]) {
    await stop(...args,{},s=>{ s.J.watch=name==="night"?1:0; if(name==="warn") { team(s,["reginald","griselda","nell"]); strong(s,400); } }); await p.locator('[data-act="fight"]').waitFor(); await p.waitForTimeout(1200);
    const r=await p.evaluate(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(); return {bar:q(".fightbar").top,button:q('[data-act="fight"]').bottom,field:q("#stagebox").bottom,styles:q(".quick-styles").bottom,hot:document.querySelector(".heads.hot")?.innerText??"",foes:document.querySelector(".foes").innerText,wide:document.documentElement.scrollWidth>innerWidth,high:innerHeight,scroll:scrollY};});
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/setup-${width}-${name}.png`});
    assert(!r.wide && r.scroll===0,`${width} ${name}`); assert(r.button<=r.high); assert(r.field<=r.bar,`${width} ${name} field ${JSON.stringify(r)}`); assert(r.styles<=r.bar,`${width} ${name} styles ${JSON.stringify(r)}`);
    if(name==="warn") { assert.match(r.hot,/Cả ba|All the foes/,"the warning shows"); const styles=await p.locator(".quick-styles").boundingBox();
      // Picking a hero or a style explains itself without pushing the buttons away.
      for(const act of ["swapstyle","unit"]) { if(act==="unit") await p.locator("#u-p1").click(); else await click(act); await p.waitForTimeout(250); const now=await p.locator(".quick-styles").boundingBox(); if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/setup-${width}-${lang}-${act}.png`}); if(height<=700) { assert(Math.abs(now.y-styles.y)<2,`${width} ${act}`);
        const bar=await p.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect(), b=document.querySelector(".rehearsal"), rg=document.createRange(); rg.selectNodeContents(b); return {top:r(".fightbar").top,text:Math.max(...[...rg.getClientRects()].map(x=>x.right)),button:r('[data-act="fight"]').left};});
        assert(now.y+now.height<=bar.top,`${width} ${act} under the bar`); assert(bar.text<=bar.button,`${width} ${act} odds run into the button ${JSON.stringify(bar)}`); } assert(await p.locator(".howto-line.now").isVisible()); } }
    if(name==="night") assert(await p.locator(".muster>.heads").count(),"the night rule shows");
    if(lang==="vi" && !["warn","night"].includes(name)) assert.match(r.foes,name==="boss"?/Troll Thu Phí.*Ếch Quăng Lưới/s:/Cóc Pháp Sư.*Yêu Tinh Thực Tập/s); console.log(width,lang,name,Math.round(r.field),Math.round(r.styles),Math.round(r.bar));
  } await done(); } console.log("Setup on a phone: foes, field and Fight in sight OK"); } finally { await b.close(); }
