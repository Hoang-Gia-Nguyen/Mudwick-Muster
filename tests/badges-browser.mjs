// On a phone, the status badges of one fighter never cover the name of another, or slide under the banner.
import { chromium } from "playwright"; import assert from "node:assert/strict";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}); let most=0, looks=0;
try{ for(const width of [390,320]) {
  const p=await (await b.newContext({viewport:{width,height:844},locale:"vi-VN"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message));
  const click=a=>p.locator(`[data-act="${a}"]:visible`).first().click();
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","quickstart"]) await click(a); await p.locator(".pathmap").waitFor();
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2),j=s.J,d=j.delve,m=d.map.nodes.find(n=>n.row===1); d.at=m.id; d.trail.push(m.id); d.open=true; m.kind="fight"; m.foes=["troll","brute","toad"]; delete m.nap; [j.main,...j.party]=["hilda","chester","bardolph"]; for(const k of [j.main,...j.party]){j.hp[k]=1;j.xp[k]=700;} s.settings.speed=2; localStorage.dm2=JSON.stringify(s);}); await p.reload();
  await click("visit"); await click("fight"); await p.locator(".sts").first().waitFor({timeout:20000});
  for(let i=0;i<70;i++) {
    const r=await p.evaluate(()=>{ if(!document.querySelector('[data-act="stopb"]') || document.querySelector(".unleashed,.cutin.on")) return null;
      const box=e=>e.getBoundingClientRect(), hit=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)), out=[], sts=[...document.querySelectorAll(".sts")];
      for(const s of sts) for(const c of s.children) { const ban=document.querySelector(".banner.on"); if(ban && hit(box(c),box(ban))) out.push("banner");
        for(const u of document.querySelectorAll(".u:not(.dead)")) { const n=u.querySelector(".nm"), q=box(n); if(hit(box(c),q)>.12*q.width*q.height) out.push(s.dataset.owner+" over "+u.id); } }
      return {out,n:sts.length}; });
    if(r){ looks++; most=Math.max(most,r.n); if(r.out.length) await p.screenshot({path:`${process.env.SHOTS??"."}/bad.png`}); assert.deepEqual(r.out,[],`${width}`); if(process.env.SHOTS && i%14===5) await p.screenshot({path:`${process.env.SHOTS}/b${width}-${String(i).padStart(2,"0")}.png`,clip:{x:0,y:50,width,height:480}}); }
    await p.waitForTimeout(200);
  }
  assert.deepEqual(errors,[]); await p.close(); }
  assert(looks>60 && most>2,`${looks} ${most}`); console.log("Badges leave names and banner readable OK"); } finally { await b.close(); }
