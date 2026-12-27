// Stops open by themselves once the party has walked there, and the party walks on by itself afterwards.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [kind,seen] of [["event",'[data-act="tale"]'],["rest",'[data-act="rest"]'],["chest",".relic-pick"],["vault",'[data-act="skipstop"]']]) {
  const {p,click,edit,state,screen,count,done}=await open(b,{width:375,height:667});
  await edit(s=>{ stage(s,kind); Object.assign(s.J.delve,{at:"start",open:false,trail:["start"]}); }); await click("visit"); await p.locator(".trail").waitFor(); await p.locator(seen).first().waitFor({timeout:4000});
  if(kind==="event") { // Closing with Escape keeps the player here, and staying is not walking on.
    await p.keyboard.press("Escape"); assert.equal(await screen(),"delve"); await p.waitForTimeout(1200); assert.equal(await count("dialog[open]"),0,"it does not nag"); await click("quit"); await click("closedlg"); assert.equal(await screen(),"delve"); assert((await state()).J.delve.open); await click("visit"); await click("tale"); await click("closedlg"); }
  if(kind==="rest") await click("rest",'[data-k="sleep"]'); if(kind==="chest") await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); if(kind==="vault") await click("skipstop");
  await p.locator('[data-act="fight"]').waitFor(); assert.equal((await state()).J.encounter.at,"end",kind); await done(); }
  console.log("Stops: open and close by themselves, never while somebody stays OK"); } finally { await b.close(); }
