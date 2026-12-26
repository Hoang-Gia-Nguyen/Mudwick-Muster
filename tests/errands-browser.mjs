// A side storyline from its last errand to the ending, the beast book, and the help it leaves behind.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";

const widths=process.env.WIDTH?[Number(process.env.WIDTH)]:[375,800,1280];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for(const width of widths) {
    const {p,click,count,state,edit,fits,look:shot,fight,done}=await open(browser,{width,quiet:true});
    // An empty book explains where to look.
    await click("town"); await click("home"); await click("book"); await click("beasts");
    assert.equal(await p.locator(".beasts .unmet").count(),20); assert.equal(await p.locator(".beasts button").count(),0);
    await fits("empty book"); await click("closedlg");
    // Five of Fen's six stages were cleared before; the last one ends the storyline.
    await edit(s=>{ for(const id of ["lotus","mill","duckkeep","caps","thorns"]) s.stages[id]=[2]; strong(s); }); await click("areas"); await click("area",'[data-k="marsh"]');
    await p.locator(".area-story summary").click(); assert.match(await p.locator(".area-story summary").innerText(),/5\/6/); await shot("errand-area");
    await edit(s=>{ stage(s,"end",["crownedSwampHydra","reedSnail"]); s.J.delve.region="reeds"; }); await click("visit"); await fight(); await p.locator("body[data-screen=end]").waitFor();
    // The guardian and its guard are met for the first time.
    const pages=await count(".new-pages p"); assert(pages>=1); await p.reload(); assert.equal(await count(".new-pages p"),pages); assert.match((await p.locator(".finale").allInnerTexts()).join(),/6\/6/); await shot("errand-end");
    await click("errandend"); await shot("errand-ending"); while(await count('[data-act="nextline"]:visible')) await click("nextline"); await fits("last line"); await click("closedlg");
    await click("areas"); await click("area",'[data-k="marsh"]'); await p.locator(".area-story summary").click(); assert(await count('.area-story [data-act="errandend"]'));
    await click("town"); await click("home"); await click("book"); await click("beasts");
    const known=Object.keys((await state()).beasts).length; assert(known>=12);
    assert.equal(await p.locator(".beasts button").count(),known);
    const name=await p.locator(".beasts button").nth(3).getAttribute("aria-label");
    await p.locator(".beasts button").nth(3).click();
    assert.equal(await p.locator(".beast-page h3").innerText(),name);
    await fits("book"); await shot("book");
    await p.locator(".shelves button").nth(3).click(); assert.equal(await p.locator(".beasts .unmet").count(),20);
    await click("closedlg"); await p.selectOption("#lang","en"); await click("book"); await click("beasts");
    assert.match(await p.locator(".beastbook").innerText(),/Beast book/);
    await done();
    console.log(`Side storyline, ending, lasting help and beast book OK at ${width}`);
  }
}finally{await browser.close()}
