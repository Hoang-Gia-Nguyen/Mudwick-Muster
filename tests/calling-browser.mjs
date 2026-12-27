// The calling at level 10: both paths can be watched before the choice, watching decides nothing, and the page fits a phone.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong, team } from "./play.mjs"; import { ORDER } from "../proto/engine/areas.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [width,height,lang] of [[375,667,"vi"],[320,640,"en"],[1280,800,"vi"]]) {
  const {p,click,state,count,screen,look,fits,done}=await open(b,{width,height,lang,change:s=>{ team(s,["hilda","chester","bardolph"]); strong(s,960); s.advances={}; s.stages=Object.fromEntries(ORDER.slice(0,4).map(x=>[x,[1]])); }});
  await click("heroes"); await p.locator('.slot[data-k="hilda"]').click(); await click("advance"); await p.locator(".crossroads").waitFor(); await p.waitForTimeout(500); assert.equal(await count(".path"),2); await look("paths");
  if(width===375) assert(await p.locator("#dlg").evaluate(e=>e.scrollHeight<=e.clientHeight+2),"both paths on one screen");
  const before=JSON.stringify(await state());
  for(const i of [0,1]) { await p.locator(`.path [data-act="demo"][data-i="${i}"]`).click(); assert.equal(await screen(),"demo"); await p.locator('.demo-parts [data-what="calling"].seen').waitFor({timeout:60000}); await fits("demo"); await p.waitForTimeout(500); await look("path"+i); await click("demoback"); await p.locator(".crossroads").waitFor(); }
  assert.equal(JSON.stringify(await state()),before,"watching decides nothing");
  await p.locator('.path [data-act="demo"][data-i="1"]').click(); await p.keyboard.press("Escape"); await p.locator(".crossroads").waitFor(); assert.deepEqual((await state()).advances,{});
  await p.locator('.path [data-act="demo"][data-i="1"]').click(); await click("demojoin"); await p.locator(".ascension").waitFor(); assert.deepEqual((await state()).advances,{hilda:1}); assert.equal(await screen(),"heroes"); await click("closedlg");
  await p.locator('.slot[data-k="chester"]').click(); await click("advance"); await p.locator('.path [data-act="ascend"][data-i="0"]').click(); await p.locator(".ascension").waitFor(); assert.deepEqual((await state()).advances,{hilda:1,chester:0}); await click("closedlg");
  await done(); }
  console.log("Calling: both paths watched, nothing decided by watching, one screen on a phone OK"); } finally { await b.close(); }
