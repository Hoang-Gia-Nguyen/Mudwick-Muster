// Harder trips: hidden at first, opened by a win, kept as a seal.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), shots=process.env.SHOTS;
try { for(const width of [390,320]) {
  const p=await (await b.newContext({viewport:{width,height:844},locale:"vi-VN"})).newPage(); p.setDefaultTimeout(9000); const errors=[]; p.on("pageerror",e=>errors.push(e.message));
  const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click(), S=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
  const look=async n=>{ assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && (document.querySelector("dialog[open]")?.scrollWidth??0)<=innerWidth),n); if(shots) { await p.waitForTimeout(800); await p.screenshot({path:`${shots}/${n}${width}.png`}); } };
  const gate=async()=>{ await click("sel",'[data-id="marsh"]'); await click("go"); await p.locator('.region').first().waitFor(); };
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
  await gate(); assert.equal(await p.locator(".dares").count(),0); await click("closedlg");
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2); s.history.push({win:true,score:1200,n:1,main:s.J.main,how:"x"}); localStorage.dm2=JSON.stringify(s);}); await p.reload();
  await gate(); assert.equal(await p.locator(".dares").count(),1); assert(!await p.locator(".dares").isVisible()); await p.locator(".harder summary").click(); assert.equal(await p.locator(".dares button:enabled").count(),1); await p.locator(".dares").scrollIntoViewIfNeeded(); await look("gate");
  await click("enterdelve",'[data-dare="1"]'); await p.locator(".pathmap").waitFor(); let s=await S(); assert.equal(s.J.delve.up,6); assert.deepEqual(s.J.dare,{at:"marsh",tier:1}); assert.match(await p.locator(".exp-head").innerText(),/Khó/); await look("trip");
  // Straight to the last guardian, with a party that cannot lose.
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2),j=s.J,d=j.delve; d.floor=2; j.route="bridge"; for(const k of [j.main,...j.party]) j.xp[k]=6900; const end=d.map.nodes.find(n=>n.kind==="end"); end.foes=["troll"]; const back=d.map.nodes.find(n=>n.row===end.row-1); d.at=back.id; d.trail.push(back.id); d.open=false; localStorage.dm2=JSON.stringify(s);}); await p.reload();
  await p.keyboard.press("ArrowDown"); await click("fight"); await p.waitForTimeout(400); await click("stopb");
  for(let i=0;i<8 && !(await S()).J.over;i++) { await p.waitForTimeout(500); for(const [a,x] of [["afterbattle",""],["prize",'[data-k="heal"]'],["visit",""],["ascend",""]]) if(await p.locator(`[data-act="${a}"]${x}:visible`).count()) { await click(a,x); break; } }
  s=await S(); assert(s.J.over?.win,JSON.stringify(s.J.over)); assert.equal(s.seals.marsh,1); assert(s.J.over.seal);
  await p.evaluate(()=>document.querySelector("dialog[open]")?.close()); assert.equal(await p.locator(".seal-won").count(),1); await p.locator(".seal-won").scrollIntoViewIfNeeded(); await look("end");
  assert.deepEqual(errors,[]);
} console.log("Harder trips: hidden, opened, won and sealed OK"); } finally { await b.close(); }
