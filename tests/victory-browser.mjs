// The page after a win: short on a phone, grand after a boss, supper last when nobody is hurt.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), shots=process.env.SHOTS;
try { for(const [width,height] of [[390,844],[320,700],[1280,800]]) {
  const p=await (await b.newContext({viewport:{width,height},locale:"vi-VN"})).newPage(); p.setDefaultTimeout(9000); const errors=[]; p.on("pageerror",e=>errors.push(e.message));
  const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click();
  const show=async(reward,hp)=>{ await p.evaluate(([reward,hp])=>{const s=JSON.parse(localStorage.dm2),j=s.J; for(const k of [j.main,...j.party]) j.hp[k]=hp; j.delve.open=false; j.reward={xp:40,drill:16,options:[],why:null,closer:[],fresh:[],fallen:[],camp:{id:"spark"},...reward}; localStorage.dm2=JSON.stringify(s);},[reward,hp]); await p.reload(); await p.locator(".triumph").waitFor(); assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)); };
  const look=async n=>{ if(shots) { await p.waitForTimeout(2300); await p.screenshot({path:`${shots}/${n}${width}.png`}); } }, order=()=>p.locator('[data-act="prize"]').evaluateAll(e=>e.map(x=>x.dataset.k));
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","quickstart"]) await click(a); await p.locator(".pathmap").waitFor();
  await show({},.6); assert.equal((await order())[0],"heal"); assert.equal(await p.locator(".felled").count(),0); await look("win");
  if(width===390) assert(await p.locator('[data-act="prize"]').first().evaluate(e=>e.getBoundingClientRect().bottom<innerHeight*.72),"the choice is in sight");
  await show({},1); assert.equal((await order()).at(-1),"heal");
  for(const felled of [["troll"],["crownedKraken","giantInkDevil"]]) { await show({felled,options:["pen","drum","pie"]},.8); assert.equal(await p.locator(".felled figure").count(),felled.length); assert(await p.locator(".felled img").evaluateAll(e=>e.every(i=>i.naturalWidth))); await look("boss"+felled.length); }
  await click("prize",'[data-k="heal"]'); await p.locator(".pathmap").waitFor(); assert.deepEqual(errors,[]);
} console.log("Victory page: short, grand after a boss, supper last OK"); } finally { await b.close(); }
