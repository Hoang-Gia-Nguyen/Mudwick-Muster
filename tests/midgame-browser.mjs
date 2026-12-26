// Level 10: the way to Advance is at the top of town, for each hero in turn. The guild list says who everyone is.
import { chromium } from "playwright"; import assert from "node:assert/strict";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[390,"vi"],[1280,"en"],[320,"vi"]]) {
  const p=await (await b.newContext({viewport:{width,height:844},locale:lang==="vi"?"vi-VN":"en-US"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message));
  const click=(a,x="")=>p.locator(`[data-act="${a}"]${x}:visible`).first().click(), S=()=>p.evaluate(()=>JSON.parse(localStorage.dm2)), look=async n=>{ await p.waitForTimeout(700); assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+" overflow"); if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/${n}${width}.png`}); };
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
  assert.equal(await p.locator(".rise").count(),0,"nobody is ready at level 1");
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2),j=s.J; for(const k of [j.main,...j.party]) j.xp[k]=960; j.wins=1; localStorage.dm2=JSON.stringify(s);}); await p.reload();
  assert(await p.locator(".rise").evaluate(e=>{const r=e.getBoundingClientRect(); return r.top>=0 && r.bottom<innerHeight*.6;}),"in sight"); await look("rise");
  for(let left=3;left>0;left--) { const k=await p.locator(".rise").getAttribute("data-k"); await click("advance",".rise"); await click("ascend"); while(await p.locator("dialog[open]").count()) { await click("closedlg"); await p.waitForTimeout(150); } assert.notEqual((await S()).advances[k],undefined); assert.equal(await p.locator(".rise").count(),left>1?1:0); }
  await click("board"); const rows=p.locator(".postings button"), said=await p.locator(".postings em").allInnerTexts(); assert.equal(await rows.count(),10); assert.equal(new Set(said).size,10,"ten different introductions"); assert(said.every(x=>x.length>15)); if(lang==="vi") assert(said.every(x=>/[à-ỹđ]/i.test(x)),"introductions in Vietnamese");
  if(width<700) assert(await rows.nth(1).evaluate(e=>e.getBoundingClientRect().bottom<innerHeight),"two heroes in sight at once"); await look("guild");
  assert.deepEqual(errors,[]); await p.close(); } console.log("Advance call and guild introductions OK"); } finally { await b.close(); }
