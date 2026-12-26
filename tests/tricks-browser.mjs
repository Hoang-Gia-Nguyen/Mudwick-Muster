// Skills of ordinary foes: the list on the setup screen, the bar that fills in battle, the page in the beast book.
import {chromium} from "playwright";
import assert from "node:assert/strict";

const url=process.env.GAME_URL||"http://localhost:5180/", shots=process.env.SHOTS;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for(const width of [375,1280]) {
    const p=await (await browser.newContext({viewport:{width,height:844}})).newPage(), errors=[];
    p.on("pageerror",e=>errors.push(e.message)); p.setDefaultTimeout(8000);
    const click=(act,extra="")=>p.locator(`[data-act="${act}"]${extra}`).first().click();
    const look=async name=>{
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+" overflows");
      if(shots) await p.screenshot({path:`${shots}/tricks-${width}-${name}.png`});
    };
    await p.goto(url); await p.selectOption("#lang","vi");
    for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
    await p.evaluate(()=>{ const s=JSON.parse(localStorage.dm2); s.cup=2; s.beasts={reedSnail:2,crownedSwampHydra:1}; for(const k of [s.J.main,...s.J.party]) s.J.xp[k]=300; localStorage.dm2=JSON.stringify(s); });
    await p.reload(); await click("sel",'[data-id="brawl"]'); await click("cup");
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
    await p.goto(url); // leaves the battle; the page restores it at setup
    await p.evaluate(()=>{ const s=JSON.parse(localStorage.dm2); s.J.encounter=null; localStorage.dm2=JSON.stringify(s); }); await p.reload();
    await click("home"); await click("book"); await click("beasts");
    await click("beasts",'[data-k="reedSnail"]'); assert.match(await p.locator(".beast-page .knack").innerText(),/Kỹ năng · Bài Ca Bốn Ngày[\s\S]*Cả phe mình bị làm Chậm/); await look("book");
    await click("beasts",'[data-k="crownedSwampHydra"]'); assert.match(await p.locator(".beast-page .knack").innerText(),/Tuyệt chiêu · Ba Đầu Cùng Cắn/);
    assert.doesNotMatch(await p.locator(".beast-page").innerText(),/\[\[|undefined/);
    assert.deepEqual(errors,[]); await p.close();
  }
  console.log("Foe skills: setup list, battle bar and beast book OK");
} finally { await browser.close(); }
