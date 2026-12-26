// A brand-new player is in a fight three taps after opening the game, and is told where they are.
import assert from "node:assert/strict"; import { chromium } from "playwright"; import { url, shots } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [width,height,locale] of [[390,844,"vi-VN"],[320,640,"vi-VN"],[1280,800,"en-US"]]) {
  const p=await (await b.newContext({viewport:{width,height},locale})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message));
  const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click(), S=()=>p.evaluate(()=>JSON.parse(localStorage.dm2)), count=s=>p.locator(s).count();
  const look=async n=>{ assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n); if(shots) { await p.waitForTimeout(900); await p.screenshot({path:`${shots}/first-${n}-${width}.png`}); } };
  await p.goto(url); assert.equal(await p.locator("#lang").inputValue(),locale.slice(0,2)); await look("cover");
  await click("continue"); await p.locator(".stage-node.next").waitFor(); await look("areas"); await click("enterstage"); await p.locator('[data-act="fight"]').waitFor(); assert.equal((await S()).J.delve.region,"reeds"); assert.equal(await count(".trail li"),4); await look("setup");
  await click("fight"); await p.locator(".viewing").waitFor(); assert.equal(await p.locator("#camopt").isVisible(),false); await look("fight");
  await p.locator(".viewing summary").click(); await p.locator("#camopt").click(); assert.equal((await S()).settings.camera,false);
  // The first stage is kind: whatever happens, the way on is on the screen.
  await click("stopb"); await p.waitForFunction(()=>document.body.dataset.screen!=="battle"); assert.equal(await p.evaluate(()=>document.body.dataset.screen),"reward");
  // The next visit goes straight back to where the player was.
  await p.reload(); await p.locator('[data-act="prize"]').first().waitFor(); assert.deepEqual(errors,[]); await p.close();
} console.log("First steps: three taps to the first fight, and straight back in OK"); } finally { await b.close(); }
