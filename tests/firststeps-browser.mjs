// A brand-new player can be on the map in four taps, and the map says what its marks mean.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), shots=process.env.SHOTS;
try { for(const [width,locale] of [[390,"vi-VN"],[320,"vi-VN"],[1280,"en-US"]]) {
  const p=await (await b.newContext({viewport:{width,height:width>700?800:844},locale})).newPage(); p.setDefaultTimeout(9000); const errors=[]; p.on("pageerror",e=>errors.push(e.message));
  const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click(), S=()=>p.evaluate(()=>JSON.parse(localStorage.dm2)), count=s=>p.locator(s).count();
  const look=async n=>{ assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n); if(shots) { await p.waitForTimeout(900); await p.screenshot({path:`${shots}/${n}${width}.png`}); } };
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main"]) await click(a);
  assert.equal(await count('[data-act="quickstart"]'),1); await look("town");
  await click("quickstart"); await p.locator(".pathmap").waitFor(); let s=await S();
  assert.equal(s.J.party.length,2); assert.equal(s.J.delve.region,"marsh"); assert.equal(s.J.loc,"delve");
  // Every mark on the map has its word below it.
  const marks=await p.evaluate(()=>{const kinds=r=>[...new Set([...document.querySelectorAll(r)].map(e=>[...e.classList].find(c=>c!=="spoil")))].sort(); return [kinds(".pathmap .spoil"),kinds(".mark-line .spoil")];});
  assert(marks[0].length); assert.deepEqual(marks[1],marks[0]); await look("map");
  await p.locator(".stop.open:visible").first().click(); assert.equal(await count(".mark-line"),0); await click("walk"); await p.locator('[data-act="fight"]').waitFor();
  await click("fight"); await p.locator(".viewing").waitFor(); assert.equal(await p.locator("#camopt").isVisible(),false); await look("fight");
  await p.locator(".viewing summary").click(); assert(await p.locator("#camopt").isVisible()); await p.locator("#camopt").click(); assert.equal((await S()).settings.camera,false);
  // Hiring by hand still works, and then the shortcut is gone.
  await p.evaluate(()=>localStorage.clear()); await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire"]) await click(a);
  assert.equal(await count('[data-act="quickstart"]'),0); await click("hire"); s=await S(); assert.equal(s.J.party.length,2); assert.equal(s.J.loc,"town");
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2); s.J.party=[]; s.J.cands=["reginald","chester"].filter(k=>k!==s.J.main).concat("bardolph").map(key=>({key,at:"tavern"})); s.history=[{win:false,n:1,score:0,main:s.J.main,how:"x"}]; localStorage.dm2=JSON.stringify(s);}); await p.reload();
  assert.equal(await count('[data-act="quickstart"]'),0); assert.deepEqual(errors,[]);
} console.log("First steps: shortcut, map marks and viewing options OK"); } finally { await b.close(); }
