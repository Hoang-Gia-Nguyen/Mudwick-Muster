// A personal story: chosen for any hero, a witness in town, a clue out in a stage, a decision, and an ending after the boss.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import {chronicles} from "../proto/engine/chronicle.js";
import { open, stage, strong, team } from "./play.mjs";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,id,branch] of [[375,"reginald",0],[1280,"finn",1]]) {
  const {p,click,count,state,edit,fight,look,done}=await open(browser,{width,quiet:true,change:s=>{ if(!s.unlocked.includes(id)) s.unlocked.push(id); strong(s,2000); }}), lines=async()=>{ while(await count('[data-act="nextline"]:visible')) await click("nextline"); };
  // Reading about somebody changes nothing. Following them opens their story, whether or not they are on the team.
  await click("heroes"); const before=await state(); await p.locator(`.hero-grid [data-act="hero"][data-k="${id}"]`).click(); assert.equal(await count(".moves p"),4); await look("chronicle-hero"); await click("closedlg"); assert.deepEqual(await state(),before);
  await p.locator(`.hero-grid [data-act="hero"][data-k="${id}"]`).click(); if(id!=="reginald") { await click("follow"); await p.locator(".novel").waitFor(); } else await click("personal");
  assert.equal((await state()).J.follow,id); await click("nextline"); await look("chronicle-witness"); await click("prevline"); await lines(); await click("accept"); assert.equal((await state()).J.personal.stage,1); await p.reload();
  // The clue lies at the next stop.
  await edit(s=>{ stage(s,"rest"); s.J.delve.at="start"; s.J.delve.open=false; s.J.delve.trail=["start"]; }); assert.equal(await count(".trail .clue"),1); await look("chronicle-road"); await click("visit"); await p.locator(".novel").waitFor(); assert.equal((await state()).J.personal.stage,2);
  await p.reload(); await click("visit"); await p.locator(".novel").waitFor(); await click("nextline"); await look("chronicle-fork"); await click("branch",`[data-i="${branch}"]`); await lines(); await click("closedlg"); assert.equal((await state()).J.personal.choice,branch);
  await edit(s=>{ stage(s,"end",["toad"]); }); await click("visit"); await fight(); if(await count(".relic-pick")) await p.locator(".relic-pick").first().click({position:{x:50,y:20}});
  await p.locator(".novel").waitFor(); await click("nextline"); await click("nextline"); await p.waitForFunction(t=>document.querySelector(".spoken")?.textContent===t,chronicles[id].choices[branch].ending[1]); await look("chronicle-ending");
  await p.reload(); assert.equal((await state()).readEndings[id],1<<branch); await click("areas"); await click("heroes"); await p.locator(`.hero-grid [data-act="hero"][data-k="${id}"]`).click(); await click("revisit"); await p.locator(".novel").waitFor();
  await done(); console.log(id,width,"follow, witness, clue, branch, ending and archive passed");
} } finally { await browser.close(); }
