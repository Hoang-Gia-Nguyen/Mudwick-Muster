// Plays the whole main story in one save: conversations, three areas and the decisions they bring.
// Set WIDTH to 1280, 375 or 800 to run one layout, so the three can run side by side.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[1280,"vi"],[375,"vi"],[800,"en"]].filter(([w])=>!process.env.WIDTH || w===Number(process.env.WIDTH))) {
  const {p,click,count,state,edit,look:shot,fight,done}=await open(browser,{width,lang,quiet:true,change:s=>strong(s,1500)});
  const talk=async()=>{ await click("saga"); while(await count('[data-act="nextline"]:visible')) await click("nextline"); };
  await click("town"); await shot("saga-town");
  // The person with the main story is the one bright button; the day's own event steps back.
  await click("sel",'[data-id="library"]'); assert.equal(await p.locator("#place .primary").count(),1); assert.equal(await p.locator("#place .primary").getAttribute("data-act"),"saga");
  await click("go"); await shot("scene"); await click("townscene"); await shot("scene-result"); await click("closedlg");
  assert((await state()).J.done.library);
  for(const [at,region] of ["marsh","regret","press"].entries()) {
    assert.equal((await state()).saga.at,at); await click("town"); await click("saga"); await shot("saga-talk"+at); await click("closedlg"); await talk(); await click("sagago");
    if(at<2) { await talk(); await click("sagago"); }
    else { assert.equal((await state()).saga.step,1); await click("town"); await click("saga"); assert(await count(".board")); await click("closedlg"); await edit(s=>{ s.unlocked.push("nell","red","tom"); }); await click("town"); }
    // The banner leads to the stage the story wants, marked with a star even while the road there is still long.
    await click("saga"); await p.locator(".stage-panel").waitFor(); assert.equal(await count(".story-mark"),1); assert.equal(await p.locator(".stage-node.on").getAttribute("data-k"),region); await shot("saga-area"+at);
    await edit(s=>{ stage(s,"end",["toad"]); s.J.delve.region=region; s.seed=at+3; }); await click("visit"); await fight(); if(await count(".relic-pick")) await p.locator(".relic-pick").first().click({position:{x:50,y:20}});
    await p.locator("body[data-screen=end]").waitFor(); assert.equal((await state()).saga.step,3); if(!await count(".novel:visible")) await click("saga"); await p.locator(".novel").waitFor(); await shot("saga-decision"+at); while(await count('[data-act="nextline"]:visible')) await click("nextline");
    await shot("saga-choices"+at); await click("sagapick",`[data-i="${at}"]`); await shot("saga-result"+at); await click("closedlg"); await shot("saga-end"+at); await click("areas");
  }
  const s=await state(); assert.deepEqual(s.saga.picks,[0,1,2]); assert.equal(s.saga.at,3); assert.equal(s.history.length,3);
  await click("town"); await shot("saga-epilogue"); await click("home"); await click("book"); await shot("saga-book"); await click("closedlg");
  console.log(width,lang,"main story passed"); await done();
}} finally { await browser.close(); }
