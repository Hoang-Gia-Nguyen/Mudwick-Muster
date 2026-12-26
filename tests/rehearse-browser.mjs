// The rehearsal beside "Fight!": it reacts to every change and spends nothing.
import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
import { chromium } from "playwright";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  for(const [width,height] of [[390,844],[320,640],[1280,800]]) {
    const {p,click,state:S,edit,done}=await open(b,{width,height}), box=p.locator(".rehearsal");
    await click("town"); await click("sel",'[data-id="brawl"]'); await click("go"); await box.waitFor(); assert.match(await box.innerText(),/Diễn tập 30 lần/);
    await edit(s=>{ Object.assign(s.J.encounter,{foes:["troll","netter","slinger"],lvl:2}); }); await box.waitFor(); const before=await S(), seen=new Set([await box.innerText()]);
    for(let i=0;i<6;i++) { await p.evaluate(i=>[...document.querySelectorAll('.stylebtns button:not(.on)')][i%3].click(),i); seen.add(await box.innerText()); }
    assert(seen.size>1,"a change of style shows"); const after=await S(); assert.equal(after.J.watch,before.J.watch); assert.deepEqual(after.J.hp,before.J.hp); assert.deepEqual(after.J.xp,before.J.xp);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)); const button=await p.locator('[data-act="fight"]').boundingBox(); assert(button.y+button.height<=height+1,"Fight stays in view");
    await click("fight"); await p.waitForFunction(()=>document.body.dataset.screen==="battle"); await done();
  }
  console.log("Rehearsal: reacts, costs nothing, fits OK");
} finally { await b.close(); }
