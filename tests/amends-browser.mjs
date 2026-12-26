// A leader who fell comes back upset, waits in town, and is won over: by a roll, or by dinner.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const width=Number(process.env.WIDTH ?? 390), shots=process.env.SHOTS;
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  const p=await (await b.newContext({viewport:{width,height:844},locale:"vi-VN"})).newPage(); p.setDefaultTimeout(9000);
  const errors=[]; p.on("pageerror",e=>errors.push(e.message)); p.on("dialog",d=>d.accept());
  const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click(), S=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
  const look=async n=>{ assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+" is too wide"); if(shots) { await p.waitForTimeout(900); await p.screenshot({path:`${shots}/${n}.png`}); } };
  await p.goto(process.env.GAME_URL); await click("newjourney"); await click("inspect"); await click("main");
  const set=how=>p.evaluate(how=>{ const s=JSON.parse(localStorage.dm2), j=s.J, k=s.unlocked.find(x=>x!==j.main && !j.party.includes(x)); s.wary=[k]; j.bench=[]; j.cands=j.cands.filter(c=>c.key!==k); if(how==="full") j.party=s.unlocked.filter(x=>x!==k && x!==j.main).slice(0,2); localStorage.dm2=JSON.stringify(s); return k; },how);

  // Other marks may cover the heart when several people wait at the same place, so try them all.
  const visit=async()=>{ for(const id of ["inn","library","square","newsroom","ferry"]) { await click("sel",`[data-id="${id}"]`); if(await p.locator('[data-act="sulk"]').count()) return; } assert.fail("nobody is waiting"); };
  let k=await set(); await p.reload(); await visit(); await look("place"); await click("sulk"); await p.locator(".sulk .try").first().waitFor(); await look("upset");
  let before=(await S()).J.watch; await click("sorry"); await p.locator(".sulk .die").waitFor(); await p.waitForTimeout(900);
  let s=await S(), ok=await p.locator(".die.good").count(); assert.deepEqual(s.wary,[]); assert.equal(s.J.watch-before,ok?0:1); assert(s.J.party.includes(k)); await look("friends"); await click("closedlg");

  k=await set("full"); await p.reload(); await visit(); await click("sulk"); before=(await S()).J.watch; await click("dinner");
  await p.locator(".sulk .goal").waitFor(); s=await S(); assert.deepEqual(s.wary,[]); assert.equal(s.J.watch-before,1); assert.deepEqual(s.J.bench,[k]); await look("dinner"); await click("closedlg");

  // With too few heroes ready, a new journey still never locks anyone out.
  await p.evaluate(()=>{ const s=JSON.parse(localStorage.dm2); s.wary=s.unlocked.slice(0,s.unlocked.length-2); s.J=null; localStorage.dm2=JSON.stringify(s); }); await p.reload();
  await click("newjourney"); await click("amends"); assert.equal((await S()).unlocked.length-(await S()).wary.length,3);
  assert.deepEqual(errors,[]); console.log("Making amends: roll, dinner, bench and spare way OK at "+width);
} finally { await b.close(); }
