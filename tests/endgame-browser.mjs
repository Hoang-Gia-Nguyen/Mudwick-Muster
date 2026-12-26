// After the main story the town names one big goal that fits the leader, and one press leads to it.
import { chromium } from "playwright"; import assert from "node:assert/strict";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const width of [390,320]) {
  const p=await (await b.newContext({viewport:{width,height:844},locale:"vi-VN"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message)); const click=(a,x="")=>p.locator(`[data-act="${a}"]${x}:visible`).first().click();
  const shot=async n=>{ await p.waitForTimeout(600); if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/end-${width}-${n}.png`}); assert(await p.evaluate(()=>{const d=document.querySelector("dialog[open]"); return document.documentElement.scrollWidth<=innerWidth && (!d || d.scrollWidth<=d.clientWidth);}),n); };
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
  for(const [name,xp,seals,want,land,tier] of [["hard",1200,{},/Đầm lầy, mức Khó/,"marsh",1],["reunion",6950,{marsh:3,regret:2,press:1},/Chinh phục Tiệc Họp Mặt Trùm Cũ/,"reunion",0],["mad",6950,{marsh:3,regret:2,press:3,reunion:3},/Hầm Mộ Hối Tiếc Nhẹ, mức Điên rồ/,"regret",3]]) {
    await p.evaluate(([xp,seals])=>{const s=JSON.parse(localStorage.dm2),j=s.J; s.saga={at:3,step:0,picks:[0,0,0],clips:0}; s.seals=seals; s.history=["bridge","regret","press"].map((route,n)=>({win:true,route,n:n+1,score:900,main:j.main,how:"x"})); for(const k of [j.main,...j.party]) j.xp[k]=xp; localStorage.dm2=JSON.stringify(s);},[xp,seals]); await p.reload();
    assert.match(await p.locator(".saga").innerText(),want); await shot(name+"-town");
    await click("saga"); assert.match(await p.locator(".strand.pick").innerText(),want); await shot(name+"-ledger"); await p.locator(".strand.pick").click();
    const goal=p.locator(tier?`.dares button[data-region="${land}"][data-dare="${tier}"]`:`.region[data-region="${land}"]`); await goal.waitFor(); await shot(name+"-map");
    const r=await goal.evaluate(e=>{const q=e.getBoundingClientRect(),d=e.closest("dialog").getBoundingClientRect(); return [q.top-d.top,d.bottom-q.bottom];}); assert(r[0]>=0 && r[1]>=0,`${width} ${name} in sight ${r}`); assert(await goal.isEnabled()); await click("closedlg");
  } assert.deepEqual(errors,[]); await p.close(); } console.log("After the story: one fitting big goal, one press away OK"); } finally { await b.close(); }
