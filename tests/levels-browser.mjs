// Levels go on past the Advance, milestones show, and level 20 is the top. Bosses of small stages carry a trait that shows in time.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const width of [390,1280]) {
  const {p,click,count,state,stop,look,fits,done}=await open(b,{width,change:s=>strong(s,2909)});
  await click("heroes"); await p.locator(".slot").first().click(); await p.getByText(/Tới cấp 15/).first().waitFor(); await look("levels-hero"); await click("closedlg");
  // A named trait: during setup, and in battle.
  await stop("end",["brute","netter","toad"],{elite:true,trait:"thorny"}); await p.locator(".heads.trait").getByText("Gai góc").waitFor(); await look("levels-trait"); await click("fight"); await p.locator(".pop.trait").first().waitFor({state:"attached"}); assert.equal(await count(".trait-tag"),3);
  // One win crosses level 15, and the podium says what that brings.
  await stop("fight",["toad","netter"],{},s=>strong(s,2909)); const before=(await state()).J; await click("fight"); await click("stopb"); await p.locator(".milestone").first().waitFor(); assert.match(await p.locator(".milestone").first().innerText(),/Lão luyện/); await look("levels-podium"); const after=(await state()).J; assert(after.xp[after.main]>before.xp[before.main]);
  // The top: a golden outline, and nothing more to reach for.
  await stop("fight",["troll","netter"],{},s=>strong(s,6940)); await click("fight"); await p.locator(".u.legendary").first().waitFor(); await click("stopb"); await p.locator('[data-act="prize"]').first().waitFor(); assert.match(await p.locator(".podium").innerText(),/20 \(tối đa\)/); await fits("top"); await done();
} console.log("Levels to 20, traits and milestones OK"); } finally { await b.close(); }
