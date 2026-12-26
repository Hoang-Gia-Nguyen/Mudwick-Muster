// The world map opens on the place that matters now, whole and in sight, at every point of the story.
import { chromium } from "playwright"; import assert from "node:assert/strict";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const width of [390,320,1280]) {
  const p=await (await b.newContext({viewport:{width,height:844},locale:"vi-VN"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message)); const click=(a,x="")=>p.locator(`[data-act="${a}"]${x}:visible`).first().click();
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a);
  for(const [name,at,step,wins,xp,lead,open] of [["one",0,2,[],0,"marsh",1],["two",1,2,["bridge"],490,"regret",2],["three",2,2,["bridge","regret"],940,"press",3],["after",3,0,["bridge","regret","press"],1200,"press",3]]) {
    await p.evaluate(([at,step,wins,xp])=>{const s=JSON.parse(localStorage.dm2),j=s.J; s.saga={at,step,picks:[0,0,0].slice(0,at),clips:0}; s.history=wins.map((route,n)=>({win:true,route,n:n+1,score:500,main:j.main,how:"x"})); for(const k of [j.main,...j.party]) j.xp[k]=xp; localStorage.dm2=JSON.stringify(s);},[at,step,wins,xp]); await p.reload();
    await click("sel",'[data-id="marsh"]'); await click("go"); await p.locator(".region.lead").waitFor(); await p.waitForTimeout(500);
    const r=await p.evaluate(()=>{const e=document.querySelector(".region.lead"), q=e.getBoundingClientRect(), d=document.querySelector("dialog[open]"); return {id:e.dataset.region,top:q.top,bottom:q.bottom,end:d.getBoundingClientRect().bottom,wide:d.scrollWidth>d.clientWidth,open:document.querySelectorAll('.mainland .region[data-act]').length,all:document.querySelectorAll(".mainland .region").length,harder:document.querySelectorAll(".harder").length};});
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/${width}-${at}${name}.png`});
    assert.equal(r.id,lead); assert(r.top>=0 && r.bottom<=r.end,`${width} ${name} in sight ${JSON.stringify(r)}`); assert(!r.wide); assert.equal(r.open,open); assert.equal(r.all,4); assert.equal(r.harder,wins.length); await click("closedlg");
  } assert.deepEqual(errors,[]); await p.close(); } console.log("World map leads with what matters OK"); } finally { await b.close(); }
