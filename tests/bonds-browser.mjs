// Two shared wins open a talk between friends, the talk sets a habit, and the habit shows up in the next fight.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[1280,"vi"],[375,"vi"],[800,"en"]].filter(([w])=>!process.env.WIDTH || w===Number(process.env.WIDTH))) {
  const {p,click,state,edit,look:shot,done}=await open(browser,{width,lang});
  const spar=async()=>{
    await click("sel",'[data-id="brawl"]'); await click("go"); await p.locator('[data-act="fight"]').waitFor();
    return async name=>{ if(name) await shot(name); await click("fight"); await p.waitForTimeout(400); await click("stopb"); await p.locator('[data-act="afterbattle"]').waitFor(); };
  };
  await click("town"); assert.equal(await p.locator('[data-act="bond"]').count(),0);
  // Strong heroes, one win short of a heart, then a real arena win.
  await edit(s=>{ const k=[s.J.main,...s.J.party].sort(); strong(s,99999); s.bonds={[`${k[0]}+${k[1]}`]:{wins:1,habit:null}}; }); await click("town");
  await (await spar())(); assert.equal(await p.locator(".bond-news").count(),1); await shot("win"); await click("afterbattle");
  let s=await state(); const pair=Object.keys(s.bonds).find(k=>s.bonds[k].wins===2); assert(pair); assert.equal(Object.keys(s.bonds).length,3);
  await click("heroes"); assert.equal(await p.locator("button.talk.bond").count(),1); await p.locator("button.talk.bond").scrollIntoViewIfNeeded(); await shot("town");
  await p.locator("button.talk.bond").click(); await shot("talk");
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  assert.equal(await p.locator('[data-act="habit"]').count(),2); await shot("choice");
  const habit=await p.locator('[data-act="habit"]').last().getAttribute("data-h");
  await p.locator('[data-act="habit"]').last().click(); await shot("made"); await click("closedlg");
  await p.reload(); s=await state(); assert.equal(s.bonds[pair].habit,habit);
  // The habit is named before the next fight, and can be changed afterwards.
  await edit(s=>{s.J.done={};}); await click("town");
  const fight=await spar(); assert.equal(await p.locator(".habits span").count(),1); await fight("setup"); await click("afterbattle");
  await click("heroes"); await p.locator(".bonds summary").click(); await p.locator('.bonds [data-act="bond"]').click();
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  assert.equal(await p.locator('.decision[aria-pressed="true"]').getAttribute("data-h"),habit);
  await click("habit"); assert.notEqual((await state()).bonds[pair].habit,habit); await click("closedlg");
  // The scrapbook keeps the talk.
  await click("town"); await click("home"); await click("book"); await p.locator("details.fall").first().locator("summary").click(); await shot("book");
  console.log(width,lang,"win, talk, habit, setup and scrapbook passed"); await done();
}} finally { await browser.close(); }
