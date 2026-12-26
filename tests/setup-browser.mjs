// Before a fight on a phone: foes named, the whole field in sight, Fight in reach, and on usual phones the style buttons too.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { road } from "./road.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,height] of [[390,844],[375,667],[320,640]]) {
  const p=await (await b.newContext({viewport:{width,height},locale:"vi-VN",reducedMotion:"reduce"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message)); const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click();
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
  await click("sel",'[data-id="marsh"]'); await click("go"); await click("enterdelve",'[data-region="marsh"]'); await p.locator(".pathmap").waitFor();
  for(const [name,args] of [["fight",["fight",["toad","netter","slinger"],null,{}]],["boss",["end",["troll","netter"],2,{}]]]) {
    await p.evaluate(road,args); await p.reload(); await p.locator(".pathmap").waitFor(); await p.keyboard.press("ArrowDown"); await p.locator('[data-act="fight"]').waitFor(); await p.waitForTimeout(1200);
    const r=await p.evaluate(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(); return {bar:q(".fightbar").top,button:q('[data-act="fight"]').bottom,field:q("#stagebox").bottom,styles:q(".quick-styles").bottom,foes:document.querySelector(".foes").innerText,wide:document.documentElement.scrollWidth>innerWidth,high:innerHeight,scroll:scrollY};});
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/setup-${width}-${name}.png`});
    assert(!r.wide && r.scroll===0,`${width} ${name}`); assert(r.button<=r.high); assert(r.field<=r.bar,`${width} ${name} field ${JSON.stringify(r)}`); if(height>800) assert(r.styles<=r.bar,`${width} ${name} styles ${JSON.stringify(r)}`);
    assert.match(r.foes,name==="boss"?/Troll Thu Phí.*Ếch Quăng Lưới/s:/Cóc Pháp Sư.*Yêu Tinh Thực Tập/s); console.log(width,name,Math.round(r.field),Math.round(r.styles),Math.round(r.bar));
    await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2); delete s.J.encounter; localStorage.dm2=JSON.stringify(s);});
  } assert.deepEqual(errors,[]); await p.close(); } console.log("Setup on a phone: foes, field and Fight in sight OK"); } finally { await b.close(); }
