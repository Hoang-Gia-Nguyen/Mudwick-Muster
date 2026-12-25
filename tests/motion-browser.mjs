// Animations follow the device until the player picks for this game, and the pick survives a reload.
import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM}), url=process.env.GAME_URL||"http://localhost:5183";
try {
  for(const width of [375,1280]) {
    const p=await browser.newPage({viewport:{width,height:830},reducedMotion:"reduce"}), errors=[]; p.on("pageerror",e=>errors.push(e.message));
    const look=()=>p.evaluate(()=>({still:document.documentElement.classList.contains("still"),moves:document.getAnimations().filter(a=>a.playState==="running").length,
      note:document.querySelectorAll(".still-note").length,wide:document.documentElement.scrollWidth>innerWidth,pick:JSON.parse(localStorage.dm2??"{}").settings?.motion}));
    await p.goto(url); await p.selectOption("#lang","vi");
    let now=await look(); assert.deepEqual([now.still,now.moves,now.note,now.wide],[true,0,1,false],"quiet device");
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/motion-${width}.png`});
    await p.locator('[data-act="motionon"]').click();
    now=await look(); assert.ok(!now.still && now.moves>5 && !now.note && now.pick==="full","turned on in the game");
    await p.reload(); now=await look(); assert.ok(!now.still && now.moves>5,"kept after a reload");
    await p.locator('[data-act="settings"]').click(); assert.equal(await p.locator("#motionopt").inputValue(),"full");
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/motion-set-${width}.png`});
    await p.selectOption("#motionopt","less"); assert.equal((await look()).still,true);
    await p.selectOption("#motionopt","auto"); now=await look(); assert.deepEqual([now.still,now.pick],[true,undefined]);
    await p.locator('[data-act="closedlg"]').click();
    await p.emulateMedia({reducedMotion:"no-preference"}); await p.waitForFunction(()=>!document.documentElement.classList.contains("still") && !document.querySelector(".still-note"),null,{timeout:5000}); // follows the device while open
    await p.reload(); now=await look(); assert.deepEqual([now.still,now.note],[false,0],"ordinary device");
    assert.deepEqual(errors,[]); await p.close();
  }
  console.log("Animations: device, in-game choice and reload OK");
} finally { await browser.close(); }
