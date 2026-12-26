// The town ledger: from the first day, after the main story, and every row's button.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";

const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for(const width of process.env.WIDTH?[Number(process.env.WIDTH)]:[375,1280]) {
    const {p,click,edit,look:fits,done}=await open(browser,{width,quiet:true}); await click("town");
    assert.match(await p.locator("#dock").innerText(),/Sổ việc 0%/);
    await click("ledger"); assert.equal(await p.locator(".strand").count(),8);
    assert.match(await p.locator(".strand.pick").innerText(),/Cốt truyện chính 0\/3/); await fits("new"); await click("closedlg");
    // The main story is over and four cup matches are won.
    await edit(s=>{ s.saga={...s.saga,at:3,step:0,picks:[0,1,0]}; s.cup=4; s.readEndings=Object.fromEntries(s.unlocked.map(k=>[k,1])); strong(s,400); s.beasts={reedSnail:1}; for(const id of ["reeds","lotus","mill","duckkeep","caps","thorns","marsh"]) s.stages[id]=[1]; }); await click("town"); assert.match(await p.locator(".saga").innerText(),/Cúp Hào Nước\. Trận tới: Bữa Sáng Nặng Bụng/); await fits("town");
    await click("saga"); assert.match(await p.locator(".strand.pick").innerText(),/Cúp Hào Nước 4\/10/); await fits("after");
    assert.doesNotMatch(await p.locator(".ledger").innerText(),/undefined|null/);
    await p.locator(".strand.pick").click(); assert.equal(await p.locator(".landmark.chosen").getAttribute("data-id"),"brawl"); assert.equal(await p.locator("dialog[open]").count(),0);
    // Each of the other rows opens something, and nothing breaks.
    for(const [i,want] of [[3,".boardhead"],[7,".beastbook"]]) {
      await click("ledger"); await p.locator(".strand").nth(i).click(); await p.locator(`dialog[open] ${want}`).first().waitFor(); await p.reload();
    }
    await click("ledger"); await p.locator(".strand").nth(1).click(); await p.locator(".stage-panel").waitFor(); await click("ledger"); await p.locator(".strand").nth(6).click(); await p.locator(".team-slots").waitFor();
    // Everything finished in English.
    await p.selectOption("#lang","en"); await click("ledger"); assert.match(await p.locator(".ledger").innerText(),/The town ledger/); await click("closedlg");
    await done();
    console.log(`Ledger, suggestions and links OK at ${width}`);
  }
}finally{await browser.close()}
