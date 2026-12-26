// Skills of ordinary foes: the list on the setup screen, the bar that fills in battle, the page in the beast book.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";

const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for(const width of [375,1280]) {
    const {p,click,edit,look,done}=await open(browser,{width,change:s=>{ s.cup=2; s.beasts={reedSnail:2,crownedSwampHydra:1}; strong(s,300); }});
    await click("town"); await click("sel",'[data-id="brawl"]'); await click("cup");
    const plan=p.locator(".foeplan"), foes=await p.locator(".foechip").allInnerTexts();
    assert.equal(await plan.evaluate(d=>d.open),false);
    await plan.locator("summary").click(); assert(await plan.evaluate(d=>d.open));
    const text=await plan.innerText();
    for(const f of foes) assert(text.includes(f.trim()+" · "),f); assert.doesNotMatch(text,/undefined|\[\[|\bhero|\bpower/);
    // Changing something on the screen keeps the list open.
    // On a phone the style switch sits right under the field and says what the new style does.
    const quick=p.locator(".quick-styles"); assert.equal(await quick.isVisible(),await p.evaluate(()=>innerWidth<=820));
    if(await quick.isVisible()) { const name=quick.locator("b").first(), was=await name.innerText(); await click("swapstyle"); assert.notEqual(await name.innerText(),was); assert(await p.locator(".howto-line b").count()); await click("swapstyle"); assert.equal(await name.innerText(),was); }
    await click("style",'[data-i="1"]'); assert(await p.locator(".foeplan").evaluate(d=>d.open));
    await p.locator(".foeplan").scrollIntoViewIfNeeded(); await look("setup");
    const names=(await plan.locator("p b").allInnerTexts()).map(x=>x.split(" · ")[1].trim());
    await p.evaluate(()=>{ window.said=new Set(); window.primed=0; new MutationObserver(()=>{ const b=document.getElementById("banner"); if(b) said.add(b.textContent.split(" · ")[1]); if(document.querySelector(".u.foe.primed")) primed++; }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["class"]}); });
    await click("fight");
    assert.equal(await p.locator(".u.foe .gauge.trick").count(),foes.length);
    await p.waitForFunction(()=>window.primed>0,null,{timeout:60000}); await look("battle");
    await p.waitForFunction(n=>n.some(x=>said.has(x)),names,{timeout:90000}); await look("skill");
    await p.reload(); await edit(s=>{ s.J.encounter=null; }); await click("home"); await click("book"); await click("beasts");
    await click("beasts",'[data-k="reedSnail"]'); assert.match(await p.locator(".beast-page .knack").innerText(),/Kỹ năng · Bài Ca Bốn Ngày[\s\S]*Cả phe mình bị làm Chậm/); await look("book");
    await click("beasts",'[data-k="crownedSwampHydra"]'); assert.match(await p.locator(".beast-page .knack").innerText(),/Tuyệt chiêu · Ba Đầu Cùng Cắn/);
    assert.doesNotMatch(await p.locator(".beast-page").innerText(),/\[\[|undefined/);
    await done();
  }
  console.log("Foe skills: setup list, battle bar and beast book OK");
} finally { await browser.close(); }
